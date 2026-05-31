<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\VisiMisi;
use Illuminate\Http\Request;
use Inertia\Inertia;

class VisiMisiController extends Controller
{
    public function index()
    {
        $visiMisi = VisiMisi::orderBy('type', 'asc') // visi dulu, baru misi
            ->orderBy('order', 'asc')
            ->orderBy('created_at', 'desc')
            ->get();
        
        return Inertia::render('Admin/VisiMisi/Index', [
            'visiMisi' => $visiMisi
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'type' => 'required|in:visi,misi',
            'text_visi' => 'nullable|string',
            'quote' => 'nullable|string',
            'title' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|in:active,inactive',
        ]);

        // Validasi: Visi hanya boleh 1
        if ($validated['type'] === 'visi') {
            $existingVisi = VisiMisi::where('type', 'visi')->first();
            if ($existingVisi) {
                return redirect()->back()->with('error', 'Visi sudah ada. Silakan hapus visi yang ada terlebih dahulu jika ingin mengganti.');
            }
        }

        // Set order untuk misi (visi tidak perlu order)
        if ($validated['type'] === 'misi') {
            $maxOrder = VisiMisi::where('type', 'misi')->max('order') ?? 0;
            $validated['order'] = $maxOrder + 1;
        } else {
            $validated['order'] = 0;
        }

        VisiMisi::create($validated);

        return redirect()->back()->with('success', ucfirst($validated['type']) . ' berhasil ditambahkan');
    }

    public function update(Request $request, $id)
    {
        $visiMisi = VisiMisi::findOrFail($id);
        
        \Log::info('Update VisiMisi Request', [
            'id' => $visiMisi->id,
            'request_data' => $request->all()
        ]);

        $validated = $request->validate([
            'type' => 'required|in:visi,misi',
            'text_visi' => 'nullable|string',
            'quote' => 'nullable|string',
            'title' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|in:active,inactive',
        ]);

        try {
            $visiMisi->update($validated);

            \Log::info('VisiMisi updated successfully', ['id' => $visiMisi->id]);

            return redirect()->route('admin.visi-misi.index')->with('success', ucfirst($validated['type']) . ' berhasil diupdate');
        } catch (\Exception $e) {
            \Log::error('Error updating visi misi: ' . $e->getMessage());
            return redirect()->back()->with('error', 'Gagal mengupdate: ' . $e->getMessage());
        }
    }

    public function destroy($id)
    {
        $visiMisi = VisiMisi::findOrFail($id);
        
        \Log::info('Delete VisiMisi Request', ['id' => $visiMisi->id, 'type' => $visiMisi->type]);

        try {
            $deletedOrder = $visiMisi->order;
            $type = $visiMisi->type;
            
            $visiMisi->delete();

            // Reorder remaining misi (hanya untuk type misi)
            if ($type === 'misi') {
                VisiMisi::where('type', 'misi')
                    ->where('order', '>', $deletedOrder)
                    ->decrement('order');
            }

            \Log::info('VisiMisi deleted successfully', ['id' => $id]);

            return redirect()->route('admin.visi-misi.index')->with('success', ucfirst($type) . ' berhasil dihapus');
        } catch (\Exception $e) {
            \Log::error('Error deleting visi misi: ' . $e->getMessage());
            return redirect()->back()->with('error', 'Gagal menghapus: ' . $e->getMessage());
        }
    }

    /**
     * Move misi up in order (hanya untuk misi)
     */
    public function moveUp($id)
    {
        $visiMisi = VisiMisi::findOrFail($id);
        
        // Hanya misi yang bisa diurutkan
        if ($visiMisi->type !== 'misi') {
            return redirect()->back()->with('error', 'Hanya misi yang dapat diurutkan');
        }
        
        // Can't move up if already at top
        if ($visiMisi->order <= 1) {
            return redirect()->back()->with('error', 'Misi sudah berada di urutan paling atas');
        }

        // Find misi above (with order = current order - 1)
        $misiAbove = VisiMisi::where('type', 'misi')
            ->where('order', $visiMisi->order - 1)
            ->first();

        if ($misiAbove) {
            // Swap orders
            $currentOrder = $visiMisi->order;
            $visiMisi->order = $misiAbove->order;
            $misiAbove->order = $currentOrder;

            $visiMisi->save();
            $misiAbove->save();

            return redirect()->back()->with('success', 'Urutan misi berhasil diubah');
        }

        return redirect()->back()->with('error', 'Gagal mengubah urutan');
    }

    /**
     * Move misi down in order (hanya untuk misi)
     */
    public function moveDown($id)
    {
        $visiMisi = VisiMisi::findOrFail($id);
        
        // Hanya misi yang bisa diurutkan
        if ($visiMisi->type !== 'misi') {
            return redirect()->back()->with('error', 'Hanya misi yang dapat diurutkan');
        }
        
        $maxOrder = VisiMisi::where('type', 'misi')->max('order');
        
        // Can't move down if already at bottom
        if ($visiMisi->order >= $maxOrder) {
            return redirect()->back()->with('error', 'Misi sudah berada di urutan paling bawah');
        }

        // Find misi below (with order = current order + 1)
        $misiBelow = VisiMisi::where('type', 'misi')
            ->where('order', $visiMisi->order + 1)
            ->first();

        if ($misiBelow) {
            // Swap orders
            $currentOrder = $visiMisi->order;
            $visiMisi->order = $misiBelow->order;
            $misiBelow->order = $currentOrder;

            $visiMisi->save();
            $misiBelow->save();

            return redirect()->back()->with('success', 'Urutan misi berhasil diubah');
        }

        return redirect()->back()->with('error', 'Gagal mengubah urutan');
    }
}
