<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Agenda;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class AgendaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Agenda::query();

        // Search functionality
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('judul', 'like', "%{$search}%")
                  ->orWhere('keterangan_singkat', 'like', "%{$search}%")
                  ->orWhere('deskripsi', 'like', "%{$search}%");
            });
        }

        // Filter by kategori
        if ($request->has('kategori') && $request->kategori) {
            $query->where('kategori', $request->kategori);
        }

        // Pagination
        $perPage = $request->get('per_page', 12);
        $agendas = $query->latest('created_at')->paginate($perPage);

        return Inertia::render('Admin/Agenda/Index', [
            'agendas' => $agendas,
            'filters' => $request->only(['search', 'per_page', 'kategori']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/Agenda/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'tanggal' => 'required|date',
            'start_time' => 'nullable|date_format:H:i',
            'end_time' => 'nullable|date_format:H:i',
            'judul' => 'required|string|max:255',
            'kategori' => 'required|in:offline,online',
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'location_url' => 'required|string|max:500',
            'keterangan_singkat' => 'nullable|string',
            'deskripsi' => 'nullable|string',
        ]);

        // Validate end_time is after start_time only if both are provided
        if ($request->filled('start_time') && $request->filled('end_time')) {
            $request->validate([
                'end_time' => 'after:start_time',
            ]);
        }

        // Handle thumbnail upload
        if ($request->hasFile('thumbnail')) {
            $file = $request->file('thumbnail');
            $filename = time() . '_' . $file->getClientOriginalName();
            $path = $file->storeAs('agendas', $filename, 'public');
            $validated['thumbnail'] = $path;
        }

        Agenda::create($validated);

        return redirect()->route('admin.agenda.index')
            ->with('success', 'Agenda berhasil ditambahkan');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $agenda = Agenda::findOrFail($id);

        return Inertia::render('Admin/Agenda/Show', [
            'agenda' => $agenda,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $agenda = Agenda::findOrFail($id);

        return Inertia::render('Admin/Agenda/Edit', [
            'agenda' => $agenda,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $agenda = Agenda::findOrFail($id);

        $validated = $request->validate([
            'tanggal' => 'required|date',
            'start_time' => 'nullable|date_format:H:i',
            'end_time' => 'nullable|date_format:H:i',
            'judul' => 'required|string|max:255',
            'kategori' => 'required|in:offline,online',
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'location_url' => 'required|string|max:500',
            'keterangan_singkat' => 'nullable|string',
            'deskripsi' => 'nullable|string',
        ]);

        // Validate end_time is after start_time only if both are provided
        if ($request->filled('start_time') && $request->filled('end_time')) {
            $request->validate([
                'end_time' => 'after:start_time',
            ]);
        }

        // Handle thumbnail upload if new file provided
        if ($request->hasFile('thumbnail')) {
            // Delete old thumbnail
            if ($agenda->thumbnail && Storage::disk('public')->exists($agenda->thumbnail)) {
                Storage::disk('public')->delete($agenda->thumbnail);
            }

            $file = $request->file('thumbnail');
            $filename = time() . '_' . $file->getClientOriginalName();
            $path = $file->storeAs('agendas', $filename, 'public');
            $validated['thumbnail'] = $path;
        } else {
            // Remove thumbnail from validated data if no new file uploaded
            unset($validated['thumbnail']);
        }

        $agenda->update($validated);

        return redirect()->route('admin.agenda.index')
            ->with('success', 'Agenda berhasil diperbarui');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $agenda = Agenda::findOrFail($id);

        // Delete thumbnail file
        if ($agenda->thumbnail && Storage::disk('public')->exists($agenda->thumbnail)) {
            Storage::disk('public')->delete($agenda->thumbnail);
        }

        $agenda->delete();

        return redirect()->route('admin.agenda.index')
            ->with('success', 'Agenda berhasil dihapus');
    }
}
