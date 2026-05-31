<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\RegularGuest;
use App\Models\Event;
use Illuminate\Http\Request;

class RegularGuestController extends Controller
{
    /**
     * Store a newly created regular guest
     */
    public function store(Request $request, string $eventId)
    {
        $event = Event::findOrFail($eventId);

        $validated = $request->validate([
            'gender' => 'required|in:Laki-laki,Perempuan',
        ]);

        $validated['event_id'] = $eventId;
        // arrived_at will be set automatically by model boot method

        RegularGuest::create($validated);

        return redirect()->route('admin.events.show', $eventId)
            ->with('success', 'Tamu reguler berhasil ditambahkan');
    }

    /**
     * Remove the specified regular guest
     */
    public function destroy(string $eventId, string $id)
    {
        $guest = RegularGuest::where('event_id', $eventId)->findOrFail($id);
        $guest->delete();

        return redirect()->route('admin.events.show', $eventId)
            ->with('success', 'Tamu reguler berhasil dihapus');
    }
}
