<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Agenda;
use Illuminate\Http\JsonResponse;

class HomeAgendaController extends Controller
{
    /**
     * Get 5 latest agendas for home page
     * 
     * @return JsonResponse
     */
    public function index(): JsonResponse
    {
        $agendaItems = Agenda::orderBy('tanggal', 'asc')
            ->orderBy('start_time', 'asc')
            ->take(5)
            ->get()
            ->map(function ($agenda) {
                return [
                    'id' => $agenda->id,
                    'date' => $agenda->tanggal->format('Y-m-d'),
                    'title' => $agenda->judul,
                    'location' => $agenda->location_url,
                    'isOnline' => $agenda->kategori === 'online',
                    'description' => $agenda->keterangan_singkat,
                    'start_time' => $agenda->start_time ? substr($agenda->start_time, 0, 5) : null,
                    'end_time' => $agenda->end_time ? substr($agenda->end_time, 0, 5) : null,
                ];
            });

        return response()->json([
            'success' => true,
            'data' => $agendaItems,
            'count' => $agendaItems->count(),
        ]);
    }
}
