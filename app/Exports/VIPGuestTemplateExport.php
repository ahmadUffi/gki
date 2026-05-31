<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromArray;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithStyles;
use Maatwebsite\Excel\Concerns\WithColumnFormatting;
use PhpOffice\PhpSpreadsheet\Style\NumberFormat;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class VIPGuestTemplateExport implements FromArray, WithHeadings, WithStyles, WithColumnFormatting
{
    public function columnFormats(): array
    {
        return [
            'F' => NumberFormat::FORMAT_TEXT,
        ];
    }

    public function array(): array
    {
        // Return sample data based on actual format
        return [
            [
                'Pdt. Stephanus Liem',
                '',
                '',
                'FALSE',
                '#FFFFFF',
                '',
            ],
            [
                'Ibu Magdalena Sri Rahaju',
                'F1',
                '',
                'FALSE',
                '#FFFFFF',
                '',
            ],
            [
                'Sdri. Gloria Stevalen',
                'F1',
                '',
                'FALSE',
                '#FFFFFF',
                '',
            ],
            [
                'Pdt. Handi Hadiwitanto',
                'F/G 2-9',
                'Pendeta GKI, GPIB, BNKP',
                'TRUE',
                '#83251E',
                '00104246758',
            ],
            [
                'Pdt. Christa Hulu',
                'F/G 2-9',
                'Pendeta GKI, GPIB, BNKP',
                'TRUE',
                '#83251E',
                '00103775594',
            ],
            [
                'Pdt. Jozef Hehanussa',
                'F/G 2-9',
                'Pendeta GKI, GPIB, BNKP',
                'TRUE',
                '#83251E',
                '00104018244',
            ],
        ];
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

    public function styles(Worksheet $sheet)
    {
        return [
            // Style the first row as bold header
            1 => ['font' => ['bold' => true, 'size' => 12]],
        ];
    }
}
