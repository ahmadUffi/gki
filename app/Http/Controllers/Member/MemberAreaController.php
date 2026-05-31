<?php

namespace App\Http\Controllers\Member;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MemberAreaController extends Controller
{
    private function minimalUser(): array
    {
        $user = auth()->user()->fresh();

        return [
            'id' => $user->id,
            'full_name' => $user->full_name,
            'email' => $user->email,
            'whatsapp_number' => $user->whatsapp_number,
            'rfid' => $user->rfid,
            'role' => $user->role,
            'status' => $user->status,
            'msg_validation' => $user->msg_validation,
            'rejection_reason' => $user->rejection_reason,
        ];
    }

    public function dashboard(Request $request)
    {
        $minimalUser = $this->minimalUser();
        $user = auth()->user()->load('memberProfile');

        // Get family members count
        $familyMembersCount = count($user->memberProfile?->list_keluarga ?? []) + 1; // +1 for the user itself

        // Get pending submissions count (Atestasi + Katekisasi)
        $pendingAtestasi = \App\Models\Atestasi::where('user_id', $user->id)
            ->where('status', 'pending')
            ->count();
        
        $pendingKatekisasi = \App\Models\Katekisasi::where('user_id', $user->id)
            ->where('status', 'pending')
            ->count();
        
        $totalPendingSubmissions = $pendingAtestasi + $pendingKatekisasi;

        // Get attendance count this month (if you have attendance table)
        // For now, we'll use a placeholder
        $attendanceThisMonth = 0; // TODO: Implement when attendance feature is ready

        return Inertia::render('Member/Dashboard', [
            'user' => $minimalUser,
            'auth' => [
                'user' => $minimalUser,
            ],
            'stats' => [
                'familyMembers' => $familyMembersCount,
                'pendingSubmissions' => $totalPendingSubmissions,
                'attendanceThisMonth' => $attendanceThisMonth,
            ],
        ]);
    }

    public function family(Request $request)
    {
        $minimalUser = $this->minimalUser();
        $user = auth()->user()->load('memberProfile');

        $listKeluarga = $user->memberProfile?->list_keluarga ?? [];

        // Enrich: untuk entri dengan nomor_id, load data profil lengkap
        $nomorIds = collect($listKeluarga)
            ->pluck('nomor_id')
            ->filter()
            ->values()
            ->toArray();

        $profiles = [];
        if (!empty($nomorIds)) {
            $profiles = \App\Models\MemberProfile::with('user')
                ->whereIn('nomor_id', $nomorIds)
                ->get()
                ->keyBy('nomor_id')
                ->toArray();
        }

        $enriched = collect($listKeluarga)->map(function ($entry) use ($profiles) {
            if (!empty($entry['nomor_id']) && isset($profiles[$entry['nomor_id']])) {
                $entry['profile_data'] = $profiles[$entry['nomor_id']];
            }
            return $entry;
        })->values()->toArray();

        return Inertia::render('Member/Family', [
            'user' => $minimalUser,
            'auth' => ['user' => $minimalUser],
            'listKeluarga' => $enriched,
        ]);
    }

    public function services(Request $request)
    {
        $minimalUser = $this->minimalUser();

        return Inertia::render('Member/Services', [
            'user' => $minimalUser,
            'auth' => [
                'user' => $minimalUser,
            ],
        ]);
    }

    public function ibadah(Request $request)
    {
        $minimalUser = $this->minimalUser();

        return Inertia::render('Member/Ibadah', [
            'user' => $minimalUser,
            'auth' => [
                'user' => $minimalUser,
            ],
        ]);
    }

    public function directory(Request $request)
    {
        $minimalUser = $this->minimalUser();
        
        $query = \App\Models\MemberProfile::with('user')
            ->whereHas('user', function($q) {
                $q->where('status', 'approved');
            });

        if ($request->has('search')) {
            $search = $request->search;
            $query->whereHas('user', function($q) use ($search) {
                $q->where('full_name', 'like', "%{$search}%");
            });
        }

        $members = $query->paginate(20)->through(function($profile) {
            return [
                'id' => $profile->id,
                'full_name' => $profile->user->full_name,
                'gender' => $profile->gender,
                'nomor_id' => $profile->nomor_id,
                'wilayah' => $profile->wilayah,
                'status_gerejawi' => $profile->status_gerejawi,
            ];
        });

        return Inertia::render('Member/Directory', [
            'user' => $minimalUser,
            'auth' => ['user' => $minimalUser],
            'members' => $members,
            'filters' => $request->only(['search']),
        ]);
    }
}
