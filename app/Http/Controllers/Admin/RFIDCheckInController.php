<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\VIPGuest;
use App\Models\Event;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class RFIDCheckInController extends Controller
{
    /**
     * Check in a VIP guest using RFID
     */
    public function checkIn(Request $request, string $eventId): JsonResponse
    {
        $validated = $request->validate([
            'rfid' => 'required|string|max:100',
        ]);

        // Find VIP guest by event_id and RFID
        $guest = VIPGuest::where('event_id', $eventId)
                         ->where('rfid', $validated['rfid'])
                         ->first();

        if (!$guest) {
            return response()->json([
                'success' => false,
                'message' => 'Tamu VIP dengan RFID tersebut tidak ditemukan untuk event ini',
            ], 404);
        }

        // Check if guest has already checked in
        if ($guest->is_attended) {
            return response()->json([
                'success' => false,
                'message' => 'Tamu VIP sudah melakukan check-in sebelumnya',
                'guest' => [
                    'id' => $guest->id,
                    'nama_tamu' => $guest->nama_tamu,
                    'no_kursi' => $guest->no_kursi,
                    'asal' => $guest->asal,
                    'warna_kursi' => $guest->warna_kursi,
                    'isinap' => $guest->isinap,
                    'is_attended' => $guest->is_attended,
                    'attended_at' => $guest->attended_at?->format('Y-m-d H:i:s'),
                ],
            ], 409); // 409 Conflict
        }

        // Check in the guest
        $guest->checkIn();

        return response()->json([
            'success' => true,
            'message' => 'Check-in berhasil',
            'guest' => [
                'id' => $guest->id,
                'nama_tamu' => $guest->nama_tamu,
                'no_kursi' => $guest->no_kursi,
                'asal' => $guest->asal,
                'warna_kursi' => $guest->warna_kursi,
                'isinap' => $guest->isinap,
                'rfid' => $guest->rfid,
                'is_attended' => $guest->is_attended,
                'attended_at' => $guest->attended_at?->format('Y-m-d H:i:s'),
            ],
        ], 200);
    }
}
