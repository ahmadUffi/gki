<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Atestasi;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AtestasiController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Atestasi::with(['user', 'approver']);

        // Search functionality
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('atestasi_number', 'like', "%{$search}%")
                  ->orWhereHas('user', function($userQuery) use ($search) {
                      $userQuery->where('full_name', 'like', "%{$search}%")
                                ->orWhere('email', 'like', "%{$search}%");
                  });
            });
        }

        // Status filter
        if ($request->has('status') && $request->status !== 'All') {
            $query->where('status', strtolower($request->status));
        }

        // Pagination
        $perPage = $request->get('per_page', 10);
        $atestasiList = $query->latest()->paginate($perPage);

        // Transform data for frontend
        $atestasiList->getCollection()->transform(function ($atestasi) {
            $statusMap = [
                'pending' => 'Menunggu',
                'approved' => 'Disetujui',
                'rejected' => 'Ditolak',
            ];

            // Get name from user or first member in members_data
            $name = $atestasi->user ? $atestasi->user->full_name : 
                    ($atestasi->members_data[0]['name'] ?? 'Manual Entry');
            $email = $atestasi->user ? $atestasi->user->email : '-';
            $whatsapp = $atestasi->user ? ($atestasi->user->whatsapp_number ?? '-') : '-';

            return [
                'id' => $atestasi->atestasi_number,
                'atestasi_id' => $atestasi->id,
                'name' => $name,
                'email' => $email,
                'whatsapp' => $whatsapp,
                'submissionDate' => $atestasi->created_at->format('d M Y'),
                'status' => $statusMap[$atestasi->status] ?? 'Pending',
                'destination_church' => $atestasi->destination_church,
                'destination_city' => $atestasi->destination_city,
                'reason' => $atestasi->reason,
                'members_data' => $atestasi->members_data ?? [],
                'form_data' => $atestasi->form_data ?? null,
            ];
        });

        return Inertia::render('Admin/Atestasi/Index', [
            'atestasiList' => $atestasiList,
            'filters' => $request->only(['search', 'status', 'per_page']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        // Get all approved members with their profiles
        $members = User::with('memberProfile')
            ->where('role', 'member')
            ->where('status', 'approved')
            ->get()
            ->map(function ($user) {
                return [
                    'user_id' => $user->id,
                    'name' => $user->full_name,
                    'email' => $user->email,
                    'whatsapp' => $user->whatsapp_number,
                    'profile' => $user->memberProfile,
                ];
            });

        return Inertia::render('Admin/Atestasi/Create', [
            'members' => $members,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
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
            'form_data' => 'nullable|array', // Accept full form data
        ]);

        // Get user_id from first member if exists
        $userId = $validated['members'][0]['user_id'] ?? null;

        $atestasi = Atestasi::create([
            'atestasi_number' => Atestasi::generateNumber(),
            'user_id' => $userId, // From first member
            'destination_church' => $validated['destination_church'],
            'destination_city' => $validated['destination_city'],
            'reason' => $validated['reason'] ?? null,
            'members_data' => $validated['members'], // Save members data
            'form_data' => $validated['form_data'] ?? null, // Save full form data for PDF
            'status' => 'approved', // Auto-approved when created by admin
            'approved_by' => auth()->id(),
            'approved_at' => now(),
        ]);

        return redirect()->route('admin.atestasi.index')
            ->with('success', 'Pengajuan atestasi berhasil dibuat');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $atestasi = Atestasi::with(['user.memberProfile', 'approver'])->findOrFail($id);

        $statusMap = [
            'pending' => 'Menunggu',
            'approved' => 'Disetujui',
            'rejected' => 'Ditolak',
        ];

        return Inertia::render('Admin/Atestasi/Show', [
            'atestasi' => [
                'id' => $atestasi->atestasi_number,
                'atestasi_id' => $atestasi->id,
                'user' => [
                    'name' => $atestasi->user->full_name,
                    'email' => $atestasi->user->email,
                    'whatsapp' => $atestasi->user->whatsapp_number,
                    'profile' => $atestasi->user->memberProfile,
                ],
                'destination_church' => $atestasi->destination_church,
                'destination_city' => $atestasi->destination_city,
                'reason' => $atestasi->reason,
                'status' => $statusMap[$atestasi->status] ?? 'Pending',
                'submissionDate' => $atestasi->created_at->format('d M Y'),
                'approvedBy' => $atestasi->approver ? $atestasi->approver->full_name : null,
                'approvedAt' => $atestasi->approved_at ? $atestasi->approved_at->format('d M Y H:i') : null,
                'rejectionReason' => $atestasi->rejection_reason,
                'documentPath' => $atestasi->document_path,
            ],
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $atestasi = Atestasi::with('user')->findOrFail($id);

        return Inertia::render('Admin/Atestasi/Edit', [
            'atestasi' => [
                'id' => $atestasi->id,
                'atestasi_number' => $atestasi->atestasi_number,
                'user_id' => $atestasi->user_id,
                'user_name' => $atestasi->user->full_name,
                'destination_church' => $atestasi->destination_church,
                'destination_city' => $atestasi->destination_city,
                'reason' => $atestasi->reason,
                'status' => $atestasi->status,
            ],
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $atestasi = Atestasi::findOrFail($id);

        $validated = $request->validate([
            'destination_church' => 'required|string|max:255',
            'destination_city' => 'required|string|max:255',
            'reason' => 'nullable|string|max:1000',
            'members_data' => 'nullable|array',
            'members_data.*.name' => 'required|string|max:255',
            'members_data.*.birthPlace' => 'nullable|string|max:255',
            'members_data.*.birthDate' => 'nullable|date',
            'members_data.*.gender' => 'required|in:L,P',
            'members_data.*.relation' => 'nullable|string|max:255',
            'members_data.*.user_id' => 'nullable|exists:users,id',
            'form_data' => 'nullable|array',
        ]);

        $atestasi->update($validated);

        return redirect()->route('admin.atestasi.index')
            ->with('success', 'Data atestasi berhasil diperbarui');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $atestasi = Atestasi::findOrFail($id);
        $atestasi->delete();

        return redirect()->route('admin.atestasi.index')
            ->with('success', 'Pengajuan atestasi berhasil dihapus');
    }

    /**
     * Approve atestasi
     */
    public function approve(string $id)
    {
        $atestasi = Atestasi::findOrFail($id);

        // Validate current status
        if ($atestasi->status !== 'pending') {
            return redirect()->back()
                ->with('error', 'Pengajuan ini sudah diproses sebelumnya. Status saat ini: ' . $atestasi->status);
        }

        $atestasi->update([
            'status' => 'approved',
            'approved_by' => auth()->id(),
            'approved_at' => now(),
            'rejection_reason' => null, // Clear rejection reason if any
        ]);

        return redirect()->back()
            ->with('success', 'Atestasi berhasil disetujui');
    }

    /**
     * Reject atestasi
     */
    public function reject(Request $request, string $id)
    {
        $validated = $request->validate([
            'rejection_reason' => 'required|string|min:10|max:500',
        ]);

        $atestasi = Atestasi::findOrFail($id);

        // Validate current status
        if ($atestasi->status !== 'pending') {
            return redirect()->back()
                ->with('error', 'Pengajuan ini sudah diproses sebelumnya. Status saat ini: ' . $atestasi->status);
        }

        $atestasi->update([
            'status' => 'rejected',
            'approved_by' => auth()->id(),
            'approved_at' => now(),
            'rejection_reason' => $validated['rejection_reason'],
        ]);

        return redirect()->back()
            ->with('success', 'Atestasi berhasil ditolak');
    }
}
