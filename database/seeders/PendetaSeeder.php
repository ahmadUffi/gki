<?php

namespace Database\Seeders;

use App\Models\Pendeta;
use Illuminate\Database\Seeder;

class PendetaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $pendetaList = [
            [
                'nama_pendeta' => 'Pdt. Dr. Yohanes Kristianto, M.Th',
                'periode' => '2020-2025',
                'selesai' => '2025-12-31',
                'status' => 'active',
            ],
            [
                'nama_pendeta' => 'Pdt. Maria Magdalena, S.Th',
                'periode' => '2021-2026',
                'selesai' => '2026-12-31',
                'status' => 'active',
            ],
            [
                'nama_pendeta' => 'Pdt. Andreas Budiman, M.Div',
                'periode' => '2018-2023',
                'selesai' => '2023-12-31',
                'status' => 'inactive',
            ],
            [
                'nama_pendeta' => 'Pdt. Sarah Wijaya, S.Th',
                'periode' => '2022-2027',
                'selesai' => '2027-12-31',
                'status' => 'active',
            ],
            [
                'nama_pendeta' => 'Pdt. David Santoso, M.Th',
                'periode' => '2015-2020',
                'selesai' => '2020-06-30',
                'status' => 'inactive',
            ],
        ];

        foreach ($pendetaList as $pendeta) {
            Pendeta::create($pendeta);
        }

        $this->command->info('Pendeta seeder completed! Created ' . count($pendetaList) . ' pendeta records.');
    }
}
