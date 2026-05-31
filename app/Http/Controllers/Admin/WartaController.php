<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Warta;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class WartaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Warta::query();

        // Search functionality
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('judul_warta', 'like', "%{$search}%")
                  ->orWhere('deskripsi_warta', 'like', "%{$search}%");
            });
        }

        // Pagination
        $perPage = $request->get('per_page', 12);
        $wartas = $query->latest()->paginate($perPage);

        return Inertia::render('Admin/Warta/Index', [
            'wartas' => $wartas,
            'filters' => $request->only(['search', 'per_page']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/Warta/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'judul_warta' => 'required|string|max:255',
            'deskripsi_warta' => 'nullable|string',
            'pdf_warta' => 'required|file|mimes:pdf|max:10240', // Max 10MB
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg|max:2048', // Max 2MB
            'tipe' => 'required|string|in:Lengkap,Khusus',
        ]);

        // Handle PDF upload
        if ($request->hasFile('pdf_warta')) {
            $file = $request->file('pdf_warta');
            $filename = time() . '_' . $file->getClientOriginalName();
            $path = $file->storeAs('wartas', $filename, 'public');
            $validated['pdf_warta'] = $path;
        }

        // Handle thumbnail upload
        if ($request->hasFile('thumbnail')) {
            $file = $request->file('thumbnail');
            $filename = 'thumb_' . time() . '_' . $file->getClientOriginalName();
            $path = $file->storeAs('wartas/thumbnails', $filename, 'public');
            $validated['thumbnail'] = $path;
        }

        Warta::create($validated);

        return redirect()->route('admin.warta.index')
            ->with('success', 'Warta berhasil ditambahkan');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $warta = Warta::findOrFail($id);

        return Inertia::render('Admin/Warta/Show', [
            'warta' => $warta,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $warta = Warta::findOrFail($id);

        return Inertia::render('Admin/Warta/Edit', [
            'warta' => $warta,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $warta = Warta::findOrFail($id);

        $validated = $request->validate([
            'judul_warta' => 'required|string|max:255',
            'deskripsi_warta' => 'nullable|string',
            'pdf_warta' => 'nullable|file|mimes:pdf|max:10240', // Max 10MB
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg|max:2048', // Max 2MB
            'tipe' => 'required|string|in:Lengkap,Khusus',
        ]);

        // Handle PDF upload if new file provided
        if ($request->hasFile('pdf_warta')) {
            // Delete old PDF
            if ($warta->pdf_warta && Storage::disk('public')->exists($warta->pdf_warta)) {
                Storage::disk('public')->delete($warta->pdf_warta);
            }

            $file = $request->file('pdf_warta');
            $filename = time() . '_' . $file->getClientOriginalName();
            $path = $file->storeAs('wartas', $filename, 'public');
            $validated['pdf_warta'] = $path;
        } else {
            unset($validated['pdf_warta']);
        }

        // Handle thumbnail upload if new file provided
        if ($request->hasFile('thumbnail')) {
            // Delete old thumbnail
            if ($warta->thumbnail && Storage::disk('public')->exists($warta->thumbnail)) {
                Storage::disk('public')->delete($warta->thumbnail);
            }

            $file = $request->file('thumbnail');
            $filename = 'thumb_' . time() . '_' . $file->getClientOriginalName();
            $path = $file->storeAs('wartas/thumbnails', $filename, 'public');
            $validated['thumbnail'] = $path;
        } else {
            unset($validated['thumbnail']);
        }

        $warta->update($validated);

        return redirect()->route('admin.warta.index')
            ->with('success', 'Warta berhasil diperbarui');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $warta = Warta::findOrFail($id);

        // Delete PDF file
        if ($warta->pdf_warta && Storage::disk('public')->exists($warta->pdf_warta)) {
            Storage::disk('public')->delete($warta->pdf_warta);
        }

        // Delete thumbnail file
        if ($warta->thumbnail && Storage::disk('public')->exists($warta->thumbnail)) {
            Storage::disk('public')->delete($warta->thumbnail);
        }

        $warta->delete();

        return redirect()->route('admin.warta.index')
            ->with('success', 'Warta berhasil dihapus');
    }
}