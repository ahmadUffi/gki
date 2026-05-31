<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\MemberProfile;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MemberVerificationController extends Controller
{
    // Verifikasi Akun
    public function accountIndex()
    {
        $members = User::where('role', 'member')
            ->orderBy('created_at', 'desc')
            ->get();

        return Inertia::render('Admin/Members/AccountVerification', [
            'members' => $members
        ]);
    }

    public function accountShow($id)
    {
        $user = User::findOrFail($id);
        
        return Inertia::render('Admin/Members/AccountVerificationDetail', [
            'user' => $user
        ]);
    }

    public function accountApprove(Request $request, $id)
    {
        $user = User::findOrFail($id);
        
        // Generate nomor_id with format GKI-YYYY-XXXX
        $year = date('Y');
        $lastNumber = MemberProfile::where('nomor_id', 'like', "GKI-{$year}-%")
            ->orderBy('nomor_id', 'desc')
            ->first();
        
        if ($lastNumber) {
            // Extract the last 4 digits and increment
            $lastSequence = (int) substr($lastNumber->nomor_id, -4);
            $newSequence = str_pad($lastSequence + 1, 4, '0', STR_PAD_LEFT);
        } else {
            // First member for this year
            $newSequence = '0001';
        }
        
        $nomor_id = "GKI-{$year}-{$newSequence}";
        
        $user->update([
            'status' => 'approved',
            'account_approved_at' => now(),
            'account_approved_by' => auth()->id(),
        ]);

        // Create or update member profile with nomor_id
        $profile = $user->memberProfile()->first();
        if ($profile) {
            // Update existing profile with nomor_id
            $profile->update([
                'nomor_id' => $nomor_id,
                'profile_approved' => true,
                'profile_approved_at' => now(),
                'profile_approved_by' => auth()->id(),
            ]);
        } else {
            // Create new profile with nomor_id
            MemberProfile::create([
                'user_id' => $user->id,
                'nomor_id' => $nomor_id,
                'profile_approved' => true,
                'profile_approved_at' => now(),
                'profile_approved_by' => auth()->id(),
            ]);
        }

        return redirect()->route('admin.members.account-verification')
            ->with('success', "Akun berhasil disetujui dengan Nomor ID: {$nomor_id}");
    }

    public function accountReject(Request $request, $id)
    {
        $request->validate([
            'rejection_reason' => 'required|string|max:500',
            'msg_validation' => 'required|string|max:1000'
        ]);

        $user = User::findOrFail($id);
        
        // Set status to rejected
        $user->update([
            'status' => 'rejected',
            'account_approved_at' => now(), // Keep timestamp to mark as "reviewed"
            'account_approved_by' => auth()->id(),
            'rejection_reason' => $request->rejection_reason,
            'msg_validation' => $request->msg_validation,
        ]);

        return redirect()->route('admin.members.account-verification')
            ->with('success', 'Akun berhasil ditolak. Data tetap tersimpan dengan status ditolak.');
    }

    // Verifikasi Biodata
    public function profileIndex()
    {
        $profiles = MemberProfile::with('user')
            ->whereHas('user', function($query) {
                $query->where('status', 'approved');
            })
            ->orderBy('is_pending_revision', 'desc')
            ->orderBy('created_at', 'desc')
            ->get();

        return Inertia::render('Admin/Members/ProfileVerification', [
            'profiles' => $profiles
        ]);
    }

    public function profileShow($id)
    {
        $profile = MemberProfile::with(['user', 'approvedBy'])->findOrFail($id);
        
        return Inertia::render('Admin/Members/ProfileVerificationDetail', [
            'profile' => $profile
        ]);
    }

    public function profileApprove(Request $request, $id)
    {
        $profile = MemberProfile::findOrFail($id);
        
        $data = [
            'profile_approved' => true,
            'profile_approved_at' => now(),
            'profile_approved_by' => auth()->id(),
            'rejection_reason' => null,
        ];

        // Jika ini adalah revisi, terapkan data tunda
        if ($profile->is_pending_revision && $profile->pending_data) {
            $data = array_merge($data, $profile->pending_data);
            $data['pending_data'] = null;
            $data['is_pending_revision'] = false;
        }

        $profile->update($data);

        // Bersihkan pesan validasi di user jika ada
        $profile->user->update(['msg_validation' => null]);

        return redirect()->route('admin.members.profile-verification')
            ->with('success', 'Biodata berhasil disetujui');
    }

    public function profileReject(Request $request, $id)
    {
        $request->validate([
            'rejection_reason' => 'required|string|max:500',
            'msg_validation' => 'required|string|max:1000'
        ]);

        $profile = MemberProfile::findOrFail($id);
        
        $profile->update([
            'profile_approved' => false,
            'profile_approved_at' => now(),
            'profile_approved_by' => auth()->id(),
            'rejection_reason' => $request->rejection_reason,
            'is_pending_revision' => false,
        ]);

        // Update pesan untuk ditampilkan di profil jemaat
        $profile->user->update([
            'msg_validation' => $request->msg_validation
        ]);

        return redirect()->route('admin.members.profile-verification')
            ->with('success', 'Biodata ditolak. Pemberitahuan telah dikirim ke jemaat.');
    }
}
