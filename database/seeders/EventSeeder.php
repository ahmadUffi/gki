<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Event;
use App\Models\VIPGuest;
use App\Models\RegularGuest;

class EventSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create sample events
        $event1 = Event::create([
            'nama_event' => 'Ibadah Minggu Pagi',
            'deskripsi' => 'Ibadah rutin minggu pagi dengan tema "Kasih Kristus yang Sempurna"',
            'tanggal' => '2026-06-07',
            'waktu' => '08:00',
            'lokasi' => 'Gereja Utama',
            'status' => 'Aktif',
        ]);

        // Add VIP guests for event 1
        VIPGuest::create([
            'event_id' => $event1->id,
            'nama_tamu' => 'Pdt. Stephanus Liem',
            'rfid' => 'RFID001',
            'no_kursi' => 'A-1',
            'asal' => 'Jakarta',
            'warna_kursi' => '#FF0000',
            'isinap' => false,
            'is_attended' => true,
            'attended_at' => now(),
        ]);

        VIPGuest::create([
            'event_id' => $event1->id,
            'nama_tamu' => 'Bapak John Doe',
            'rfid' => 'RFID002',
            'no_kursi' => 'A-2',
            'asal' => 'Bandung',
            'warna_kursi' => '#0000FF',
            'isinap' => true,
        ]);

        // Add regular guests for event 1
        RegularGuest::create([
            'event_id' => $event1->id,
            'gender' => 'Laki-laki',
        ]);

        RegularGuest::create([
            'event_id' => $event1->id,
            'gender' => 'Perempuan',
        ]);

        RegularGuest::create([
            'event_id' => $event1->id,
            'gender' => 'Laki-laki',
        ]);

        $event2 = Event::create([
            'nama_event' => 'Persekutuan Pemuda',
            'deskripsi' => 'Persekutuan rutin pemuda GKI dengan sharing dan diskusi',
            'tanggal' => '2026-06-14',
            'waktu' => '19:00',
            'lokasi' => 'Aula Gereja',
            'status' => 'Dijadwalkan',
        ]);

        // Add VIP guests for event 2
        VIPGuest::create([
            'event_id' => $event2->id,
            'nama_tamu' => 'Ibu Jane Smith',
            'rfid' => 'RFID003',
            'no_kursi' => 'B-1',
            'asal' => 'Surabaya',
            'warna_kursi' => '#00FF00',
        ]);

        $event3 = Event::create([
            'nama_event' => 'Kebaktian Paskah',
            'deskripsi' => 'Perayaan Paskah 2026 - Kebangkitan Kristus',
            'tanggal' => '2026-04-20',
            'waktu' => '06:00',
            'lokasi' => 'Gereja Utama',
            'status' => 'Dijadwalkan',
        ]);

        $event4 = Event::create([
            'nama_event' => 'Ibadah Natal',
            'deskripsi' => 'Perayaan Natal 2025 - Kelahiran Yesus Kristus',
            'tanggal' => '2025-12-25',
            'waktu' => '18:00',
            'lokasi' => 'Gereja Utama',
            'status' => 'Selesai',
        ]);

        // Add VIP guests for event 4
        VIPGuest::create([
            'event_id' => $event4->id,
            'nama_tamu' => 'Bapak Robert Wilson',
            'rfid' => 'RFID004',
            'no_kursi' => 'C-1',
            'asal' => 'Semarang',
            'warna_kursi' => '#FFFF00',
            'is_attended' => true,
            'attended_at' => '2025-12-25 18:00:00',
        ]);

        VIPGuest::create([
            'event_id' => $event4->id,
            'nama_tamu' => 'Ibu Maria Garcia',
            'rfid' => 'RFID005',
            'no_kursi' => 'C-2',
            'asal' => 'Yogyakarta',
            'warna_kursi' => '#FF00FF',
            'is_attended' => true,
            'attended_at' => '2025-12-25 18:05:00',
        ]);

        // Add regular guests for event 4
        for ($i = 0; $i < 10; $i++) {
            RegularGuest::create([
                'event_id' => $event4->id,
                'gender' => $i % 2 === 0 ? 'Laki-laki' : 'Perempuan',
                'created_at' => '2025-12-25 18:' . str_pad($i, 2, '0', STR_PAD_LEFT) . ':00',
            ]);
        }

        $this->command->info('✓ Events seeded successfully!');
        $this->command->info('  - 4 events created');
        $this->command->info('  - 5 VIP guests created');
        $this->command->info('  - 13 regular guests created');
    }
}
