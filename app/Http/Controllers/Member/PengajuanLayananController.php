<?php

namespace App\Http\Controllers\Member;

use App\Http\Controllers\Controller;
use App\Models\Atestasi;
use App\Models\Katekisasi;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PengajuanLayananController extends Controller
{
    /**
     * Display main pengajuan layanan page with statistics
     */
    public function index()
    {
        $userId = auth()->id();

        // Get statistics for Atestasi
        $atestasiTotal = Atestasi::where('user_id', $userId)->count(); // All submissions
        $atestasiPending = Atestasi::where('user_id', $userId)
            ->where('status', 'pending')
            ->count();
        
        $atestasiApproved = Atestasi::where('user_id', $userId)
            ->where('status', 'approved')
            ->count();
        
        $atestasiTotal = Atestasi::where('user_id', $userId)->count();

        // Get statistics for Katekisasi
        $katekisasiTotal = Katekisasi::where('user_id', $userId)->count(); // All submissions
        $katekisasiPending = Katekisasi::where('user_id', $userId)
            ->where('status', 'pending')
            ->count();
        
        $katekisasiApproved = Katekisasi::where('user_id', $userId)
            ->where('status', 'approved')
            ->count();
        
        $katekisasiTotal = Katekisasi::where('user_id', $userId)->count();

        // Calculate totals (accumulation)
        $totalPending = $atestasiPending + $katekisasiPending;
        $totalApproved = $atestasiApproved + $katekisasiApproved;
        $totalActive = $atestasiTotal + $katekisasiTotal; // Changed: count all submissions

        return Inertia::render('Member/PengajuanLayanan/Index', [
            'statistics' => [
                'totalActive' => $totalActive,
                'pending' => $totalPending,
                'approved' => $totalApproved,
            ],
        ]);
    }

    /**
     * Display list of Atestasi submissions
     */
    public function atestasiList()
    {
        $userId = auth()->id();

        $atestasiList = Atestasi::where('user_id', $userId)
            ->with('user.memberProfile') // Load user relationship with profile
            ->latest()
            ->get()
            ->map(function ($atestasi) {
                $statusMap = [
                    'pending' => 'Menunggu',
                    'approved' => 'Selesai',
                    'rejected' => 'Ditolak',
                ];

                return [
                    'id' => $atestasi->id,
                    'atestasi_number' => $atestasi->atestasi_number,
                    'destination_church' => $atestasi->destination_church,
                    'destination_city' => $atestasi->destination_city,
                    'reason' => $atestasi->reason,
                    'status' => $atestasi->status,
                    'statusLabel' => $statusMap[$atestasi->status] ?? 'Pending',
                    'submissionDate' => $atestasi->created_at->format('d M Y'),
                    'members_data' => $atestasi->members_data ?? [],
                    'rejection_reason' => $atestasi->rejection_reason,
                    'user_name' => isset($atestasi->members_data[0]['name']) 
                        ? $atestasi->members_data[0]['name'] 
                        : ($atestasi->user->full_name ?? 'N/A'), // First member name or fallback to user
                    'user' => [
                        'id' => $atestasi->user->id,
                        'name' => $atestasi->user->full_name ?? '',
                        'profile' => $atestasi->user->memberProfile ? [
                            'birth_place' => $atestasi->user->memberProfile->birth_place,
                            'birth_date' => $atestasi->user->memberProfile->birth_date,
                            'gender' => $atestasi->user->memberProfile->gender,
                        ] : null,
                    ],
                ];
            });

        // Calculate statistics for Atestasi only
        $totalAtestasi = Atestasi::where('user_id', $userId)->count(); // All submissions
        $pending = Atestasi::where('user_id', $userId)
            ->where('status', 'pending')
            ->count();
        
        $approved = Atestasi::where('user_id', $userId)
            ->where('status', 'approved')
            ->count();

        return Inertia::render('Member/PengajuanLayanan/Atestasi/Index', [
            'atestasiList' => $atestasiList,
            'statistics' => [
                'totalActive' => $totalAtestasi, // Changed: count all submissions
                'pending' => $pending,
                'approved' => $approved,
            ],
        ]);
    }

    /**
     * Show form to create Atestasi
     */
    public function atestasiCreate()
    {
        $user = User::with('memberProfile')->findOrFail(auth()->id());

        // Only return current logged-in user data with null safety
        $member = [
            'user_id' => $user->id,
            'name' => $user->full_name ?? '',
            'email' => $user->email ?? '',
            'whatsapp' => $user->whatsapp_number ?? '',
            'profile' => $user->memberProfile ?? null,
        ];

        return Inertia::render('Member/PengajuanLayanan/Atestasi/Create', [
            'member' => $member,
        ]);
    }

    /**
     * Store Atestasi submission
     */
    public function atestasiStore(Request $request)
    {
        $validated = $request->validate([
            'destination_church' => 'required|string|max:255',
            'destination_city' => 'required|string|max:255',
            'reason' => 'nullable|string|max:1000',
            'members' => 'required|array|min:1',
            'members.*.name' => 'required|string|max:255',
            'members.*.birthPlace' => 'nullable|string|max:255',
            'members.*.birthDate' => 'nullable|date',
            'members.*.gender' => 'required|in:L,P',
            'members.*.relation' => 'nullable|string|max:255',
            'members.*.user_id' => 'nullable|exists:users,id',
            'form_data' => 'nullable|array',
        ]);

        // Ensure user_id is always the logged-in user
        $userId = auth()->id();

        Atestasi::create([
            'atestasi_number' => Atestasi::generateNumber(),
            'user_id' => $userId,
            'destination_church' => $validated['destination_church'],
            'destination_city' => $validated['destination_city'],
            'reason' => $validated['reason'] ?? null,
            'members_data' => $validated['members'],
            'form_data' => $validated['form_data'] ?? null,
            'status' => 'pending', // Member submissions are pending
            'approved_by' => null,
            'approved_at' => null,
        ]);

        return redirect()->route('member.pengajuan-layanan.atestasi.index')
            ->with('success', 'Pengajuan atestasi berhasil dikirim');
    }

    /**
     * Display list of Katekisasi submissions
     */
    public function katekisasiList()
    {
        $userId = auth()->id();

        $katekisasiList = Katekisasi::where('user_id', $userId)
            ->with('user.memberProfile') // Load user relationship with profile
            ->latest()
            ->get()
            ->map(function ($katekisasi) {
                $statusMap = [
                    'pending' => 'Menunggu',
                    'approved' => 'Selesai',
                    'rejected' => 'Ditolak',
                ];

                return [
                    'id' => $katekisasi->id,
                    'katekisasi_number' => $katekisasi->katekisasi_number,
                    'status' => $katekisasi->status,
                    'statusLabel' => $statusMap[$katekisasi->status] ?? 'Pending',
                    'submissionDate' => $katekisasi->created_at->format('d M Y'),
                    'form_data' => $katekisasi->form_data,
                    'rejection_reason' => $katekisasi->rejection_reason,
                    'applicant_name' => isset($katekisasi->form_data['namaLengkap']) 
                        ? $katekisasi->form_data['namaLengkap'] 
                        : (auth()->user()->full_name ?? 'N/A'), // Form data name or fallback to user
                    'user' => [
                        'id' => $katekisasi->user->id,
                        'name' => $katekisasi->user->full_name ?? '',
                        'profile' => $katekisasi->user->memberProfile ? [
                            'birth_place' => $katekisasi->user->memberProfile->birth_place,
                            'birth_date' => $katekisasi->user->memberProfile->birth_date,
                            'gender' => $katekisasi->user->memberProfile->gender,
                        ] : null,
                    ],
                ];
            });

        // Calculate statistics for Katekisasi only
        $totalKatekisasi = Katekisasi::where('user_id', $userId)->count(); // All submissions
        $pending = Katekisasi::where('user_id', $userId)
            ->where('status', 'pending')
            ->count();
        
        $approved = Katekisasi::where('user_id', $userId)
            ->where('status', 'approved')
            ->count();

        return Inertia::render('Member/PengajuanLayanan/Katekisasi/Index', [
            'katekisasiList' => $katekisasiList,
            'statistics' => [
                'totalActive' => $totalKatekisasi, // Changed: count all submissions
                'pending' => $pending,
                'approved' => $approved,
            ],
        ]);
    }

    /**
     * Show form to create Katekisasi
     */
    public function katekisasiCreate()
    {
        $user = User::with('memberProfile')->findOrFail(auth()->id());

        // Only return current logged-in user data with null safety
        $member = [
            'user_id' => $user->id,
            'name' => $user->full_name ?? '',
            'email' => $user->email ?? '',
            'whatsapp' => $user->whatsapp_number ?? '',
            'profile' => $user->memberProfile ?? null,
        ];

        return Inertia::render('Member/PengajuanLayanan/Katekisasi/Create', [
            'member' => $member,
        ]);
    }

    /**
     * Store Katekisasi submission
     */
    public function katekisasiStore(Request $request)
    {
        $validated = $request->validate([
            'form_data' => 'required|array',
        ]);

        // Ensure user_id is always the logged-in user
        $userId = auth()->id();

        Katekisasi::create([
            'katekisasi_number' => Katekisasi::generateNumber(),
            'user_id' => $userId,
            'form_data' => $validated['form_data'],
            'status' => 'pending', // Member submissions are pending
            'approved_by' => null,
            'approved_at' => null,
        ]);

        return redirect()->route('member.pengajuan-layanan.katekisasi.index')
            ->with('success', 'Pengajuan katekisasi berhasil dikirim');
    }

    /**
     * Update Atestasi submission (only if status is pending or rejected)
     */
    public function atestasiUpdate(Request $request, $id)
    {
        $userId = auth()->id();

        // Find atestasi and ensure it belongs to current user
        $atestasi = Atestasi::where('id', $id)
            ->where('user_id', $userId)
            ->whereIn('status', ['pending', 'rejected']) // Only allow editing pending or rejected
            ->firstOrFail();

        $validated = $request->validate([
            'destination_church' => 'required|string|max:255',
            'destination_city' => 'required|string|max:255',
            'reason' => 'nullable|string|max:1000',
            'members' => 'required|array|min:1',
            'members.*.name' => 'required|string|max:255',
            'members.*.birthPlace' => 'nullable|string|max:255',
            'members.*.birthDate' => 'nullable|date',
            'members.*.gender' => 'required|in:L,P',
            'members.*.relation' => 'nullable|string|max:255',
        ]);

        $atestasi->update([
            'destination_church' => $validated['destination_church'],
            'destination_city' => $validated['destination_city'],
            'reason' => $validated['reason'] ?? null,
            'members_data' => $validated['members'],
            'status' => 'pending', // Reset to pending when edited
            'rejection_reason' => null, // Clear rejection reason
        ]);

        return redirect()->route('member.pengajuan-layanan.atestasi.index')
            ->with('success', 'Pengajuan atestasi berhasil diperbarui');
    }

    /**
     * Update Katekisasi submission (only if status is pending or rejected)
     */
    public function katekisasiUpdate(Request $request, $id)
    {
        $userId = auth()->id();

        // Find katekisasi and ensure it belongs to current user
        $katekisasi = Katekisasi::where('id', $id)
            ->where('user_id', $userId)
            ->whereIn('status', ['pending', 'rejected']) // Only allow editing pending or rejected
            ->firstOrFail();

        $validated = $request->validate([
            'form_data' => 'required|array',
        ]);

        $katekisasi->update([
            'form_data' => $validated['form_data'],
            'status' => 'pending', // Reset to pending when edited
            'rejection_reason' => null, // Clear rejection reason
        ]);

        return redirect()->route('member.pengajuan-layanan.katekisasi.index')
            ->with('success', 'Pengajuan katekisasi berhasil diperbarui');
    }

    /**
     * Download PDF (only if status is approved)
     */
    public function downloadPdf($type, $id)
    {
        $userId = auth()->id();

        if ($type === 'atestasi') {
            $document = Atestasi::where('id', $id)
                ->where('user_id', $userId)
                ->where('status', 'approved')
                ->firstOrFail();
            
            $fileName = 'Atestasi_' . $document->atestasi_number . '.pdf';
            
            // Generate PDF using view
            $pdf = \Barryvdh\DomPDF\Facade\Pdf::loadView('pdf.atestasi', [
                'atestasi' => $document,
            ]);
            
            return $pdf->download($fileName);
            
        } elseif ($type === 'katekisasi') {
            $document = Katekisasi::where('id', $id)
                ->where('user_id', $userId)
                ->where('status', 'approved')
                ->firstOrFail();
            
            $fileName = 'Katekisasi_' . $document->katekisasi_number . '.pdf';
            
            // Generate PDF using view
            $pdf = \Barryvdh\DomPDF\Facade\Pdf::loadView('pdf.katekisasi', [
                'katekisasi' => $document,
            ]);
            
            return $pdf->download($fileName);
            
        } else {
            abort(404);
        }
    }
}