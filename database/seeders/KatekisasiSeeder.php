<?php

namespace Database\Seeders;

use App\Models\Katekisasi;
use App\Models\User;
use Illuminate\Database\Seeder;

class KatekisasiSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get admin user for approval
        $admin = User::where('role', 'admin')->first();
        
        // Get some member users
        $members = User::where('role', 'member')
            ->where('status', 'approved')
            ->limit(5)
            ->get();

        if ($members->isEmpty()) {
            $this->command->warn('No approved members found. Please run MemberSeeder first.');
            return;
        }

        $katekisasiData = [
            [
                'user_id' => $members[0]->id ?? null,
                'status' => 'approved',
                'approved_by' => $admin->id ?? null,
                'approved_at' => now()->subDays(10),
                'form_data' => [
                    'nama_lengkap' => $members[0]->full_name ?? 'John Doe',
                    'tempat_lahir' => 'Purwokerto',
                    'tanggal_lahir' => '2005-03-15',
                    'alamat' => 'Jl. Sudirman No. 123, Purwokerto',
                    'nomor_telepon' => $members[0]->whatsapp_number ?? '081234567890',
                    'nama_orang_tua' => 'Bapak John Senior',
                    'gereja_asal' => 'GKI Martadireja',
                    'tanggal_baptis' => '2010-05-20',
                    'kelas_katekisasi' => 'Kelas A - Sabtu 14:00',
                    'motivasi' => 'Ingin memperdalam iman dan mengikuti sidi',
                ],
            ],
            [
                'user_id' => $members[1]->id ?? null,
                'status' => 'pending',
                'form_data' => [
                    'nama_lengkap' => $members[1]->full_name ?? 'Jane Smith',
                    'tempat_lahir' => 'Banyumas',
                    'tanggal_lahir' => '2006-07-22',
                    'alamat' => 'Jl. Ahmad Yani No. 45, Banyumas',
                    'nomor_telepon' => $members[1]->whatsapp_number ?? '081234567891',
                    'nama_orang_tua' => 'Ibu Jane Senior',
                    'gereja_asal' => 'GKI Martadireja',
                    'tanggal_baptis' => '2011-08-15',
                    'kelas_katekisasi' => 'Kelas B - Minggu 10:00',
                    'motivasi' => 'Persiapan untuk mengikuti sidi tahun ini',
                ],
            ],
            [
                'user_id' => $members[2]->id ?? null,
                'status' => 'approved',
                'approved_by' => $admin->id ?? null,
                'approved_at' => now()->subDays(5),
                'form_data' => [
                    'nama_lengkap' => $members[2]->full_name ?? 'Michael Johnson',
                    'tempat_lahir' => 'Cilacap',
                    'tanggal_lahir' => '2005-11-10',
                    'alamat' => 'Jl. Gatot Subroto No. 78, Cilacap',
                    'nomor_telepon' => $members[2]->whatsapp_number ?? '081234567892',
                    'nama_orang_tua' => 'Bapak Michael Senior',
                    'gereja_asal' => 'GKI Martadireja',
                    'tanggal_baptis' => '2010-12-25',
                    'kelas_katekisasi' => 'Kelas A - Sabtu 14:00',
                    'motivasi' => 'Mengikuti jejak kakak yang sudah sidi',
                ],
            ],
            [
                'user_id' => $members[3]->id ?? null,
                'status' => 'rejected',
                'approved_by' => $admin->id ?? null,
                'approved_at' => now()->subDays(3),
                'rejection_reason' => 'Data baptis belum lengkap. Mohon dilengkapi terlebih dahulu.',
                'form_data' => [
                    'nama_lengkap' => $members[3]->full_name ?? 'Sarah Williams',
                    'tempat_lahir' => 'Purbalingga',
                    'tanggal_lahir' => '2007-02-14',
                    'alamat' => 'Jl. Jenderal Sudirman No. 90, Purbalingga',
                    'nomor_telepon' => $members[3]->whatsapp_number ?? '081234567893',
                    'nama_orang_tua' => 'Ibu Sarah Senior',
                    'gereja_asal' => 'GKI Martadireja',
                    'tanggal_baptis' => null, // Data tidak lengkap
                    'kelas_katekisasi' => 'Kelas B - Minggu 10:00',
                    'motivasi' => 'Ingin mengikuti katekisasi',
                ],
            ],
            [
                'user_id' => $members[4]->id ?? null,
                'status' => 'pending',
                'form_data' => [
                    'nama_lengkap' => $members[4]->full_name ?? 'David Brown',
                    'tempat_lahir' => 'Kebumen',
                    'tanggal_lahir' => '2006-09-05',
                    'alamat' => 'Jl. Diponegoro No. 12, Kebumen',
                    'nomor_telepon' => $members[4]->whatsapp_number ?? '081234567894',
                    'nama_orang_tua' => 'Bapak David Senior',
                    'gereja_asal' => 'GKI Martadireja',
                    'tanggal_baptis' => '2011-04-10',
                    'kelas_katekisasi' => 'Kelas A - Sabtu 14:00',
                    'motivasi' => 'Persiapan sidi dan melayani di gereja',
                ],
            ],
        ];

        foreach ($katekisasiData as $data) {
            if ($data['user_id']) {
                $katekisasi = Katekisasi::create([
                    'katekisasi_number' => Katekisasi::generateNumber(),
                    'user_id' => $data['user_id'],
                    'status' => $data['status'],
                    'approved_by' => $data['approved_by'] ?? null,
                    'approved_at' => $data['approved_at'] ?? null,
                    'rejection_reason' => $data['rejection_reason'] ?? null,
                    'form_data' => $data['form_data'],
                ]);
            }
        }

        $this->command->info('Katekisasi seeder completed! Created ' . count($katekisasiData) . ' katekisasi records.');
    }
}
