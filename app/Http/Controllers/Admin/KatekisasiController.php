<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Katekisasi;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class KatekisasiController extends Controller
{
    public function index(Request $request)
    {
        $query = Katekisasi::with(['user', 'approver']);

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('katekisasi_number', 'like', "%{$search}%")
                    ->orWhereHas('user', function ($userQuery) use ($search) {
                        $userQuery->where('full_name', 'like', "%{$search}%")
                            ->orWhere('email', 'like', "%{$search}%");
                    });
            });
        }

        if ($request->has('status') && $request->status !== 'All') {
            $query->where('status', strtolower($request->status));
        }

        $perPage = $request->get('per_page', 10);
        $list = $query->latest()->paginate($perPage);

        $list->getCollection()->transform(function ($item) {
            $statusMap = [
                'pending' => 'Menunggu',
                'approved' => 'Disetujui',
                'rejected' => 'Ditolak',
            ];

            return [
                'id' => $item->katekisasi_number,
                'katekisasi_id' => $item->id,
                'name' => $item->user->full_name,
                'email' => $item->user->email,
                'whatsapp' => $item->user->whatsapp_number ?? '-',
                'submissionDate' => $item->created_at->format('d M Y'),
                'status' => $statusMap[$item->status] ?? 'Pending',
                'formData' => $item->form_data,
            ];
        });

        return Inertia::render('Admin/Katekisasi/Index', [
            'katekisasiList' => $list,
            'filters' => $request->only(['search', 'status', 'per_page']),
        ]);
    }

    public function create()
    {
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

        return Inertia::render('Admin/Katekisasi/Create', [
            'members' => $members,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => 'nullable|exists:users,id', // Nullable for manual entry
            'form_data' => 'required|array',
        ]);

        Katekisasi::create([
            'katekisasi_number' => Katekisasi::generateNumber(),
            'user_id' => $validated['user_id'] ?? null,
            'form_data' => $validated['form_data'],
            'status' => 'approved', // Auto-approved when created by admin
            'approved_by' => auth()->id(),
            'approved_at' => now(),
        ]);

        return redirect()->route('admin.katekisasi.index')
            ->with('success', 'Pengajuan katekisasi berhasil dibuat');
    }

    public function update(Request $request, string $id)
    {
        $katekisasi = Katekisasi::findOrFail($id);

        $validated = $request->validate([
            'form_data' => 'required|array',
        ]);

        $katekisasi->update([
            'form_data' => $validated['form_data'],
        ]);

        return redirect()->route('admin.katekisasi.index')
            ->with('success', 'Data katekisasi berhasil diperbarui');
    }

    public function destroy(string $id)
    {
        $katekisasi = Katekisasi::findOrFail($id);
        $katekisasi->delete();

        return redirect()->route('admin.katekisasi.index')
            ->with('success', 'Pengajuan katekisasi berhasil dihapus');
    }

    public function approve(string $id)
    {
        $katekisasi = Katekisasi::findOrFail($id);

        // Validate current status
        if ($katekisasi->status !== 'pending') {
            return redirect()->back()
                ->with('error', 'Pengajuan ini sudah diproses sebelumnya. Status saat ini: ' . $katekisasi->status);
        }

        $katekisasi->update([
            'status' => 'approved',
            'approved_by' => auth()->id(),
            'approved_at' => now(),
            'rejection_reason' => null,
        ]);

        return redirect()->back()->with('success', 'Katekisasi berhasil disetujui');
    }

    public function reject(Request $request, string $id)
    {
        $validated = $request->validate([
            'rejection_reason' => 'required|string|min:10|max:500',
        ]);

        $katekisasi = Katekisasi::findOrFail($id);

        // Validate current status
        if ($katekisasi->status !== 'pending') {
            return redirect()->back()
                ->with('error', 'Pengajuan ini sudah diproses sebelumnya. Status saat ini: ' . $katekisasi->status);
        }

        $katekisasi->update([
            'status' => 'rejected',
            'approved_by' => auth()->id(),
            'approved_at' => now(),
            'rejection_reason' => $validated['rejection_reason'],
        ]);

        return redirect()->back()->with('success', 'Katekisasi berhasil ditolak');
    }

    // Unused resource methods (kept for Route::resource compatibility)
    public function show(string $id)
    {
        return redirect()->route('admin.katekisasi.index');
    }

    public function edit(string $id)
    {
        return redirect()->route('admin.katekisasi.index');
    }

    /**
     * Search members for combobox
     */
    public function searchMembers(Request $request)
    {
        $search = $request->get('search', '');
        
        $query = User::with('memberProfile')
            ->where('role', 'member')
            ->where('status', 'approved');

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('full_name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('whatsapp_number', 'like', "%{$search}%");
            });
        }

        $members = $query->limit(20)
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

        return response()->json([
            'members' => $members,
        ]);
    }
}
