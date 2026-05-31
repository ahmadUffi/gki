<?php

namespace App\Exports;

use App\Models\VIPGuest;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class VIPGuestExport implements FromCollection, WithHeadings, WithMapping
{
    protected $eventId;

    public function __construct(string $eventId)
    {
        $this->eventId = $eventId;
    }

    public function collection()
    {
        return VIPGuest::where('event_id', $this->eventId)
            ->orderBy('id')
            ->get();
    }

    public function headings(): array
    {
        return [
            'nama_tamu',
            'no_kursi',
            'asal',
            'isinap',
            'warna_kursi',
            'rfid',
        ];
    }

    public function map($guest): array
    {
        return [
            $guest->nama_tamu,
            $guest->no_kursi ?? '',
            $guest->asal ?? '',
            $guest->isinap ? 'Ya' : 'Tidak',
            $guest->warna_kursi ?? '#5c5c5c',
            $guest->rfid ?? '',
        ];
    }
}
