<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\VisiMisi;

class VisiMisiSeeder extends Seeder
{
    /**
     * Run the database seeder.
     */
    public function run(): void
    {
        // Clear existing data
        VisiMisi::truncate();

        // Visi
        VisiMisi::create([
            'type' => 'visi',
            'text_visi' => 'Bertransformasi dalam hidup kerohanian yang berakar, bertumbuh, dan berbuah pada pengenalan yang benar pada Allah Tritunggal.',
            'quote' => 'Sebab itu jadilah penurut-penurut Allah, seperti anak-anak yang kekasih. - Efesus 5:1',
            'status' => 'active',
            'order' => 0,
        ]);

        // Misi 1
        VisiMisi::create([
            'type' => 'misi',
            'title' => 'Pendalaman Firman',
            'description' => 'Menjadi gereja yang makin mendalam dalam mengenal Firman Tuhan.',
            'status' => 'active',
            'order' => 1,
        ]);

        // Misi 2
        VisiMisi::create([
            'type' => 'misi',
            'title' => 'Persekutuan & Ibadah',
            'description' => 'Memperkuat persekutuan sesama anggota melalui Ibadah dan Pelayanan.',
            'status' => 'active',
            'order' => 2,
        ]);

        // Misi 3
        VisiMisi::create([
            'type' => 'misi',
            'title' => 'Pelayanan Kasih',
            'description' => 'Meningkatkan pelayanan berdasarkan kasih kepada sesama, baik anggota jemaat maupun mereka yang di luar lingkungan gereja.',
            'status' => 'active',
            'order' => 3,
        ]);

        // Misi 4
        VisiMisi::create([
            'type' => 'misi',
            'title' => 'Perluasan Kerajaan Allah',
            'description' => 'Memperluas kerajaan Allah melalui penginjilan.',
            'status' => 'active',
            'order' => 4,
        ]);
    }
}