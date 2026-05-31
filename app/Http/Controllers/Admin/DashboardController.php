<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\MemberProfile;
use App\Models\Atestasi;
use App\Models\Katekisasi;
use App\Models\Warta;
use Inertia\Inertia;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function index()
    {
        // Count pending account verifications
        $pendingAccounts = User::where('role', 'member')
            ->where('status', 'pending')
            ->count();

        // Count pending profile verifications (not approved and not reviewed yet)
        $pendingProfiles = MemberProfile::where('profile_approved', false)
            ->whereNull('profile_approved_at')
            ->count();

        // Count rejected profiles that need re-review (not approved but has been reviewed)
        $rejectedProfiles = MemberProfile::where('profile_approved', false)
            ->whereNotNull('profile_approved_at')
            ->count();

        // Pending Atestasi count
        $pendingAtestasi = Atestasi::where('status', 'pending')->count();

        // Published Warta this year
        $publishedWartaThisYear = Warta::whereYear('created_at', Carbon::now()->year)->count();

        // Get recent submissions with PENDING status only (Atestasi & Katekisasi) - 2 each
        $recentAtestasi = Atestasi::with('user')
            ->where('status', 'pending')
            ->latest()
            ->take(2)
            ->get()
            ->map(function ($atestasi) {
                return [
                    'id' => $atestasi->atestasi_number,
                    'nama' => $atestasi->user->name ?? 'N/A',
                    'jenis_pengajuan' => 'atestasi',
                    'tanggal_pengajuan' => Carbon::parse($atestasi->created_at)->format('d M Y'),
                    'status' => $atestasi->status,
                    'type' => 'layanan',
                ];
            });

        $recentKatekisasi = Katekisasi::with('user')
            ->where('status', 'pending')
            ->latest()
            ->take(2)
            ->get()
            ->map(function ($katekisasi) {
                return [
                    'id' => $katekisasi->katekisasi_number,
                    'nama' => $katekisasi->user->name ?? 'N/A',
                    'jenis_pengajuan' => 'katekisasi',
                    'tanggal_pengajuan' => Carbon::parse($katekisasi->created_at)->format('d M Y'),
                    'status' => $katekisasi->status,
                    'type' => 'layanan',
                ];
            });

        // Get recent PENDING account verifications - 2 latest
        $recentPendingAccounts = User::where('role', 'member')
            ->where('status', 'pending')
            ->latest()
            ->take(2)
            ->get()
            ->map(function ($user) {
                return [
                    'id' => 'ACC-' . str_pad($user->id, 4, '0', STR_PAD_LEFT),
                    'nama' => $user->name ?? 'N/A',
                    'jenis_pengajuan' => 'verifikasi_akun',
                    'tanggal_pengajuan' => Carbon::parse($user->created_at)->format('d M Y'),
                    'status' => 'pending',
                    'type' => 'verifikasi',
                ];
            });

        // Get recent PENDING profile verifications - 2 latest
        // Include both: new profiles (never reviewed) AND revised profiles (pending revision)
        $recentPendingProfiles = MemberProfile::with('user')
            ->where(function($query) {
                // New profiles that haven't been reviewed
                $query->where('profile_approved', false)
                      ->whereNull('profile_approved_at');
            })
            ->orWhere('is_pending_revision', true) // OR profiles pending revision
            ->latest('updated_at')
            ->take(2)
            ->get()
            ->map(function ($profile) {
                return [
                    'id' => 'PRF-' . str_pad($profile->user_id, 4, '0', STR_PAD_LEFT),
                    'nama' => $profile->user->name ?? 'N/A',
                    'jenis_pengajuan' => 'verifikasi_biodata',
                    'tanggal_pengajuan' => Carbon::parse($profile->updated_at)->format('d M Y'),
                    'status' => 'pending',
                    'type' => 'verifikasi',
                ];
            });

        // Merge all pending submissions and sort by date
        $recentSubmissions = $recentAtestasi
            ->concat($recentKatekisasi)
            ->concat($recentPendingAccounts)
            ->concat($recentPendingProfiles)
            ->sortByDesc('tanggal_pengajuan')
            ->values();

        // Get gender statistics from member profiles
        $maleCount = MemberProfile::where('gender', 'Laki-laki')->count();
        $femaleCount = MemberProfile::where('gender', 'Perempuan')->count();
        
        // Total members with complete profile (all profiles, not just with gender)
        $totalMembersWithProfile = MemberProfile::count();
        
        // Members with profile created this week (Sunday to Saturday)
        $startOfWeek = Carbon::now()->startOfWeek(Carbon::SUNDAY);
        $endOfWeek = Carbon::now()->endOfWeek(Carbon::SATURDAY);
        
        $membersThisWeek = MemberProfile::whereBetween('created_at', [$startOfWeek, $endOfWeek])
            ->count();

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'pendingAccounts' => $pendingAccounts,
                'pendingProfiles' => $pendingProfiles,
                'rejectedProfiles' => $rejectedProfiles,
                'totalMembers' => $totalMembersWithProfile,
                'membersThisWeek' => $membersThisWeek,
                'pendingAtestasi' => $pendingAtestasi,
                'publishedWartaThisYear' => $publishedWartaThisYear,
            ],
            'recentSubmissions' => $recentSubmissions,
            'genderData' => [
                'male' => $maleCount,
                'female' => $femaleCount,
            ],
        ]);
    }
}
