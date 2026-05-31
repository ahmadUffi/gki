<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\VIPGuest;
use App\Models\Event;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class VIPGuestController extends Controller
{
    /**
     * Store a newly created VIP guest
     */
    public function store(Request $request, string $eventId)
    {
        $event = Event::findOrFail($eventId);

        $validated = $request->validate([
            'nama_tamu' => 'required|string|max:255',
            'no_kursi' => 'nullable|string|max:50',
            'warna_kursi' => 'nullable|string|max:7',
            'asal' => 'nullable|string|max:255',
            'isinap' => 'boolean',
            'rfid' => [
                'nullable',
                'string',
                'max:100',
                Rule::unique('vip_guests', 'rfid')->where(function ($query) use ($eventId) {
                    return $query->where('event_id', $eventId);
                }),
            ],
        ]);

        $validated['event_id'] = $eventId;
        
        // Set default warna_kursi if empty
        if (empty($validated['warna_kursi'])) {
            $validated['warna_kursi'] = '#5c5c5c';
        }

        VIPGuest::create($validated);

        return redirect()->route('admin.events.show', $eventId)
            ->with('success', 'Tamu VIP berhasil ditambahkan');
    }

    /**
     * Update the specified VIP guest
     */
    public function update(Request $request, string $eventId, int $id)
    {
        $guest = VIPGuest::where('event_id', $eventId)->findOrFail($id);

        $validated = $request->validate([
            'nama_tamu' => 'required|string|max:255',
            'no_kursi' => 'nullable|string|max:50',
            'warna_kursi' => 'nullable|string|max:7',
            'asal' => 'nullable|string|max:255',
            'isinap' => 'boolean',
            'rfid' => [
                'nullable',
                'string',
                'max:100',
                Rule::unique('vip_guests', 'rfid')->where(function ($query) use ($eventId) {
                    return $query->where('event_id', $eventId);
                })->ignore($id),
            ],
        ]);

        // Set default warna_kursi if empty
        if (empty($validated['warna_kursi'])) {
            $validated['warna_kursi'] = '#5c5c5c';
        }

        $guest->update($validated);

        return redirect()->route('admin.events.show', $eventId)
            ->with('success', 'Tamu VIP berhasil diperbarui');
    }

    /**
     * Remove the specified VIP guest
     */
    public function destroy(string $eventId, int $id)
    {
        $guest = VIPGuest::where('event_id', $eventId)->findOrFail($id);
        $guest->delete();

        return redirect()->route('admin.events.show', $eventId)
            ->with('success', 'Tamu VIP berhasil dihapus');
    }
}
