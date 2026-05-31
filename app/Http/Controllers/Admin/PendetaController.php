<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Pendeta;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PendetaController extends Controller
{
    public function index()
    {
        $pendetas = Pendeta::orderBy('order', 'asc')
            ->orderBy('created_at', 'desc')
            ->get();
        
        return Inertia::render('Admin/Pendeta/Index', [
            'pendetas' => $pendetas
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama_pendeta' => 'required|string|max:255',
            'gambar' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'jabatan' => 'nullable|string|max:255',
            'quote' => 'nullable|string',
            'order' => 'nullable|integer',
            'periode' => 'required|string|max:255',
            'selesai' => 'required|date',
            'status' => 'required|in:active,inactive',
        ]);

        // Set order to last position (total pendeta + 1)
        $maxOrder = Pendeta::max('order') ?? 0;
        $validated['order'] = $maxOrder + 1;

        // Handle image upload
        if ($request->hasFile('gambar')) {
            $image = $request->file('gambar');
            $imageName = time() . '_' . $image->getClientOriginalName();
            $image->move(public_path('storage/pendeta'), $imageName);
            $validated['gambar'] = 'storage/pendeta/' . $imageName;
        }

        Pendeta::create($validated);

        return redirect()->back()->with('success', 'Pendeta berhasil ditambahkan');
    }

    public function update(Request $request, $id)
    {
        $pendeta = Pendeta::findOrFail($id);
        
        \Log::info('Update Pendeta Request', [
            'id' => $pendeta->id,
            'request_data' => $request->except('gambar'),
            'has_file' => $request->hasFile('gambar')
        ]);

        $validated = $request->validate([
            'nama_pendeta' => 'required|string|max:255',
            'gambar' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'jabatan' => 'nullable|string|max:255',
            'quote' => 'nullable|string',
            'order' => 'nullable|integer',
            'periode' => 'required|string|max:255',
            'selesai' => 'required|date',
            'status' => 'required|in:active,inactive',
        ]);

        try {
            // Handle image upload
            if ($request->hasFile('gambar')) {
                // Delete old image if exists
                if ($pendeta->gambar && file_exists(public_path($pendeta->gambar))) {
                    @unlink(public_path($pendeta->gambar));
                }

                $image = $request->file('gambar');
                $imageName = time() . '_' . $image->getClientOriginalName();
                $image->move(public_path('storage/pendeta'), $imageName);
                $validated['gambar'] = 'storage/pendeta/' . $imageName;
            }

            $pendeta->update($validated);

            \Log::info('Pendeta updated successfully', ['id' => $pendeta->id]);

            return redirect()->route('admin.pendeta.index')->with('success', 'Pendeta berhasil diupdate');
        } catch (\Exception $e) {
            \Log::error('Error updating pendeta: ' . $e->getMessage());
            return redirect()->back()->with('error', 'Gagal mengupdate pendeta: ' . $e->getMessage());
        }
    }

    public function destroy($id)
    {
        $pendeta = Pendeta::findOrFail($id);
        
        \Log::info('Delete Pendeta Request', ['id' => $pendeta->id, 'nama' => $pendeta->nama_pendeta]);

        try {
            $deletedOrder = $pendeta->order;
            
            // Delete image if exists
            if ($pendeta->gambar && file_exists(public_path($pendeta->gambar))) {
                @unlink(public_path($pendeta->gambar));
                \Log::info('Image deleted', ['path' => $pendeta->gambar]);
            }

            $pendeta->delete();

            // Reorder remaining pendetas (decrease order for all pendetas after deleted one)
            Pendeta::where('order', '>', $deletedOrder)
                ->decrement('order');

            \Log::info('Pendeta deleted successfully', ['id' => $pendeta->id]);

            return redirect()->route('admin.pendeta.index')->with('success', 'Pendeta berhasil dihapus');
        } catch (\Exception $e) {
            \Log::error('Error deleting pendeta: ' . $e->getMessage());
            return redirect()->back()->with('error', 'Gagal menghapus pendeta: ' . $e->getMessage());
        }
    }

    /**
     * Move pendeta up in order
     */
    public function moveUp($id)
    {
        $pendeta = Pendeta::findOrFail($id);
        
        // Can't move up if already at top
        if ($pendeta->order <= 1) {
            return redirect()->back()->with('error', 'Pendeta sudah berada di urutan paling atas');
        }

        // Find pendeta above (with order = current order - 1)
        $pendetaAbove = Pendeta::where('order', $pendeta->order - 1)->first();

        if ($pendetaAbove) {
            // Swap orders
            $currentOrder = $pendeta->order;
            $pendeta->order = $pendetaAbove->order;
            $pendetaAbove->order = $currentOrder;

            $pendeta->save();
            $pendetaAbove->save();

            return redirect()->back()->with('success', 'Urutan pendeta berhasil diubah');
        }

        return redirect()->back()->with('error', 'Gagal mengubah urutan');
    }

    /**
     * Move pendeta down in order
     */
    public function moveDown($id)
    {
        $pendeta = Pendeta::findOrFail($id);
        $maxOrder = Pendeta::max('order');
        
        // Can't move down if already at bottom
        if ($pendeta->order >= $maxOrder) {
            return redirect()->back()->with('error', 'Pendeta sudah berada di urutan paling bawah');
        }

        // Find pendeta below (with order = current order + 1)
        $pendetaBelow = Pendeta::where('order', $pendeta->order + 1)->first();

        if ($pendetaBelow) {
            // Swap orders
            $currentOrder = $pendeta->order;
            $pendeta->order = $pendetaBelow->order;
            $pendetaBelow->order = $currentOrder;

            $pendeta->save();
            $pendetaBelow->save();

            return redirect()->back()->with('success', 'Urutan pendeta berhasil diubah');
        }

        return redirect()->back()->with('error', 'Gagal mengubah urutan');
    }
}
