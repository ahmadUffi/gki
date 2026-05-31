<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Atestasi;
use App\Models\User;
use Carbon\Carbon;

class AtestasiSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get some member users
        $members = User::where('role', 'member')
            ->where('status', 'approved')
            ->limit(10)
            ->get();

        if ($members->isEmpty()) {
            $this->command->warn('No approved members found. Please run MemberSeeder first.');
            return;
        }

        $churches = [
            ['name' => 'GKI Gejayan', 'city' => 'Yogyakarta'],
            ['name' => 'GKI Kota Baru', 'city' => 'Yogyakarta'],
            ['name' => 'GKI Ngaglik', 'city' => 'Sleman'],
            ['name' => 'GKI Immanuel', 'city' => 'Jakarta'],
            ['name' => 'GKI Pondok Indah', 'city' => 'Jakarta'],
            ['name' => 'GKI Kebayoran Baru', 'city' => 'Jakarta'],
            ['name' => 'GKI Diponegoro', 'city' => 'Surabaya'],
            ['name' => 'GKI Darmo', 'city' => 'Surabaya'],
            ['name' => 'GKI Cimahi', 'city' => 'Bandung'],
            ['name' => 'GKI Pasir Kaliki', 'city' => 'Bandung'],
        ];

        $reasons = [
            'Pindah domisili karena pekerjaan',
            'Mengikuti pasangan yang bekerja di kota lain',
            'Melanjutkan pendidikan',
            'Pindah rumah ke lokasi yang lebih dekat dengan gereja tujuan',
            'Ingin bergabung dengan keluarga yang sudah beribadah di gereja tujuan',
            'Mencari lingkungan ibadah yang lebih sesuai',
            'Pindah tugas kerja',
            'Menikah dan mengikuti gereja pasangan',
        ];

        $statuses = ['pending', 'approved', 'rejected'];
        $admin = User::where('role', 'admin')->first();

        foreach ($members as $index => $member) {
            $church = $churches[$index % count($churches)];
            $status = $statuses[$index % count($statuses)];
            $createdAt = Carbon::now()->subDays(rand(1, 90));

            $atestasi = Atestasi::create([
                'atestasi_number' => 'ANS-' . date('Y') . '-' . str_pad($index + 1, 3, '0', STR_PAD_LEFT),
                'user_id' => $member->id,
                'destination_church' => $church['name'],
                'destination_city' => $church['city'],
                'reason' => $reasons[$index % count($reasons)],
                'status' => $status,
                'created_at' => $createdAt,
                'updated_at' => $createdAt,
            ]);

            // If approved or rejected, add approval data
            if ($status === 'approved') {
                $atestasi->update([
                    'approved_by' => $admin->id,
                    'approved_at' => $createdAt->addDays(rand(1, 7)),
                ]);
            } elseif ($status === 'rejected') {
                $rejectionReasons = [
                    'Data anggota belum lengkap',
                    'Masih ada kewajiban yang belum diselesaikan',
                    'Dokumen pendukung tidak valid',
                    'Informasi gereja tujuan tidak jelas',
                ];
                $atestasi->update([
                    'approved_by' => $admin->id,
                    'approved_at' => $createdAt->addDays(rand(1, 7)),
                    'rejection_reason' => $rejectionReasons[array_rand($rejectionReasons)],
                ]);
            }
        }

        $this->command->info('Atestasi seeder completed successfully!');
        $this->command->info('Created ' . $members->count() . ' atestasi records.');
    }
}
