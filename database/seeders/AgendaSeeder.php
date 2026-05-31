<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Agenda;
use Carbon\Carbon;

class AgendaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $agendas = [
            // Ibadah Minggu
            [
                'tanggal' => Carbon::now()->next(Carbon::SUNDAY),
                'judul' => 'Ibadah Minggu I - "Kasih yang Sejati"',
                'kategori' => 'offline',
                'thumbnail' => null, // Akan menggunakan default image
                'location_url' => 'https://maps.google.com/?q=GKI+Martadireja+Purwokerto',
                'keterangan_singkat' => 'Ibadah Minggu pertama dengan tema "Kasih yang Sejati" - 08:00-10:00 WIB',
                'deskripsi' => 'Ibadah Minggu pertama bulan ini dengan tema "Kasih yang Sejati" berdasarkan 1 Korintus 13:4-8. Waktu: 08:00-10:00 WIB. Akan ada baptisan untuk 3 anggota jemaat baru dan penyambutan anggota baru. Setelah ibadah akan ada fellowship dan makan bersama di aula gereja.'
            ],
            [
                'tanggal' => Carbon::now()->next(Carbon::SUNDAY),
                'judul' => 'Ibadah Sore - Suasana Intim',
                'kategori' => 'offline',
                'thumbnail' => null, // Akan menggunakan default image
                'location_url' => 'https://maps.google.com/?q=GKI+Martadireja+Purwokerto',
                'keterangan_singkat' => 'Ibadah sore dengan suasana yang lebih intim - 17:00-19:00 WIB',
                'deskripsi' => 'Ibadah sore dengan liturgi yang lebih sederhana dan suasana yang lebih intim. Waktu: 17:00-19:00 WIB. Cocok untuk keluarga muda dan mereka yang tidak bisa hadir di ibadah pagi. Akan ada sesi sharing dan doa bersama.'
            ],

            // Ibadah Minggu berikutnya
            [
                'tanggal' => Carbon::now()->next(Carbon::SUNDAY)->addWeek(),
                'judul' => 'Ibadah Minggu II - Penyambutan Anggota Baru',
                'kategori' => 'offline',
                'thumbnail' => null, // Akan menggunakan default image
                'location_url' => 'https://maps.google.com/?q=GKI+Martadireja+Purwokerto',
                'keterangan_singkat' => 'Ibadah dengan acara penyambutan anggota baru - 08:00-10:00 WIB',
                'deskripsi' => 'Ibadah Minggu kedua dengan tema "Keluarga Allah" dan acara khusus penyambutan 5 anggota jemaat baru yang telah menyelesaikan kelas katekisasi. Waktu: 08:00-10:00 WIB. Akan ada sesi perkenalan dan pemberian sertifikat keanggotaan.'
            ],

            // Kegiatan Pemuda
            [
                'tanggal' => Carbon::now()->next(Carbon::FRIDAY),
                'judul' => 'Persekutuan Pemuda - "Youth Night"',
                'kategori' => 'offline',
                'thumbnail' => null, // Akan menggunakan default image
                'location_url' => 'https://maps.google.com/?q=GKI+Martadireja+Purwokerto',
                'keterangan_singkat' => 'Persekutuan pemuda dengan tema "Hidup Bermakna di Era Digital" - 19:00-21:00 WIB',
                'deskripsi' => 'Persekutuan pemuda bulanan dengan tema "Hidup Bermakna di Era Digital". Waktu: 19:00-21:00 WIB. Akan ada sharing dari narasumber muda, games interaktif, worship contemporary, dan snack bersama. Terbuka untuk usia 17-30 tahun.'
            ],

            // Kegiatan Anak
            [
                'tanggal' => Carbon::now()->next(Carbon::SATURDAY),
                'judul' => 'Sekolah Minggu - "Petualangan Iman"',
                'kategori' => 'offline',
                'thumbnail' => null, // Akan menggunakan default image
                'location_url' => 'https://maps.google.com/?q=GKI+Martadireja+Purwokerto',
                'keterangan_singkat' => 'Sekolah Minggu dengan tema petualangan iman untuk anak-anak - 09:00-11:00 WIB',
                'deskripsi' => 'Sekolah Minggu spesial dengan tema "Petualangan Iman" untuk anak usia 5-12 tahun. Waktu: 09:00-11:00 WIB. Akan ada cerita interaktif, games edukatif, craft time, dan snack sehat. Anak-anak akan belajar tentang tokoh-tokoh Alkitab melalui permainan yang menyenangkan.'
            ],

            // Kegiatan Wanita
            [
                'tanggal' => Carbon::now()->next(Carbon::WEDNESDAY),
                'judul' => 'Persekutuan Wanita - "Perempuan Bijak"',
                'kategori' => 'offline',
                'thumbnail' => null, // Akan menggunakan default image
                'location_url' => 'https://maps.google.com/?q=GKI+Martadireja+Purwokerto',
                'keterangan_singkat' => 'Persekutuan wanita dengan tema "Perempuan Bijak dalam Keluarga" - 10:00-12:00 WIB',
                'deskripsi' => 'Persekutuan wanita mingguan dengan tema "Perempuan Bijak dalam Keluarga" berdasarkan Amsal 31. Waktu: 10:00-12:00 WIB. Akan ada sharing dari ibu-ibu berpengalaman, sesi tanya jawab, dan doa syafaat. Tersedia childcare untuk ibu-ibu yang membawa anak kecil.'
            ],

            // Kegiatan Pria
            [
                'tanggal' => Carbon::now()->next(Carbon::SATURDAY)->addWeek(),
                'judul' => 'Men\'s Breakfast - "Kepemimpinan Kristen"',
                'kategori' => 'offline',
                'thumbnail' => null, // Akan menggunakan default image
                'location_url' => 'https://maps.google.com/?q=GKI+Martadireja+Purwokerto',
                'keterangan_singkat' => 'Sarapan pagi pria dengan diskusi kepemimpinan Kristen - 06:00-08:00 WIB',
                'deskripsi' => 'Sarapan pagi khusus pria dengan tema "Kepemimpinan Kristen di Rumah dan Tempat Kerja". Waktu: 06:00-08:00 WIB. Akan ada sharing dari para bapak yang berpengalaman, diskusi kelompok kecil, dan sarapan bergizi. Kesempatan yang baik untuk membangun persaudaraan antar pria di jemaat.'
            ],

            // Kegiatan Sosial
            [
                'tanggal' => Carbon::now()->addWeeks(2)->next(Carbon::SATURDAY),
                'judul' => 'Bakti Sosial - "Berbagi Kasih untuk Sesama"',
                'kategori' => 'offline',
                'thumbnail' => null, // Akan menggunakan default image
                'location_url' => 'https://maps.google.com/?q=Panti+Asuhan+Kasih+Purwokerto',
                'keterangan_singkat' => 'Kegiatan bakti sosial ke panti asuhan dan panti jompo - 08:00-15:00 WIB',
                'deskripsi' => 'Kegiatan bakti sosial bulanan ke Panti Asuhan Kasih dan Panti Jompo Sejahtera. Waktu: 08:00-15:00 WIB. Akan ada pembagian sembako, pakaian layak pakai, dan program hiburan untuk anak-anak dan lansia. Jemaat diundang untuk berpartisipasi dengan membawa donasi atau menjadi volunteer.'
            ],

            // Pelatihan Online
            [
                'tanggal' => Carbon::now()->addWeeks(3)->next(Carbon::SATURDAY),
                'judul' => 'Pelatihan Pelayanan Online - "Menjadi Pelayan yang Efektif"',
                'kategori' => 'online',
                'thumbnail' => null, // Akan menggunakan default image
                'location_url' => 'https://zoom.us/j/123456789',
                'keterangan_singkat' => 'Pelatihan online untuk meningkatkan kualitas pelayanan jemaat - 09:00-16:00 WIB',
                'deskripsi' => 'Pelatihan sehari penuh secara online untuk semua pelayan di berbagai bidang pelayanan. Waktu: 09:00-16:00 WIB via Zoom. Materi meliputi: kepemimpinan Kristen, komunikasi efektif, manajemen waktu, dan spiritualitas pelayan. Akan dipimpin oleh narasumber berpengalaman dan tersedia sertifikat kehadiran.'
            ],

            // Retreat
            [
                'tanggal' => Carbon::now()->addMonth()->next(Carbon::FRIDAY),
                'judul' => 'Retreat Jemaat - "Pembaruan Rohani"',
                'kategori' => 'offline',
                'thumbnail' => null, // Akan menggunakan default image
                'location_url' => 'https://maps.google.com/?q=Villa+Pinus+Batu+Malang',
                'keterangan_singkat' => 'Retreat 3 hari 2 malam untuk pembaruan rohani jemaat - 15:00 WIB',
                'deskripsi' => 'Retreat jemaat 3 hari 2 malam di Villa Pinus, Batu, Malang dengan tema "Pembaruan Rohani untuk Kehidupan yang Berbuah". Mulai: Jumat 15:00 WIB. Program meliputi: ibadah harian, sesi renungan, sharing kelompok, rekreasi, dan fellowship. Terbuka untuk seluruh anggota jemaat dengan biaya terjangkau.'
            ],

            // Ibadah Online
            [
                'tanggal' => Carbon::now()->addWeeks(4)->next(Carbon::SUNDAY),
                'judul' => 'Ibadah Online - "Bersatu dalam Doa"',
                'kategori' => 'online',
                'thumbnail' => null, // Akan menggunakan default image
                'location_url' => 'https://youtube.com/live/gki-martadireja',
                'keterangan_singkat' => 'Ibadah online dengan tema "Bersatu dalam Doa" - 08:00-10:00 WIB',
                'deskripsi' => 'Ibadah Minggu online dengan tema "Bersatu dalam Doa" berdasarkan Matius 18:20. Waktu: 08:00-10:00 WIB via YouTube Live. Jemaat dapat mengikuti dari rumah masing-masing dan berpartisipasi melalui chat. Akan ada sesi doa bersama dan kesempatan untuk sharing testimoni.'
            ],

            // Natal (jika mendekati Desember)
            [
                'tanggal' => Carbon::create(date('Y'), 12, 24),
                'judul' => 'Ibadah Natal - "Terang Dunia Telah Datang"',
                'kategori' => 'offline',
                'thumbnail' => null, // Akan menggunakan default image
                'location_url' => 'https://maps.google.com/?q=GKI+Martadireja+Purwokerto',
                'keterangan_singkat' => 'Perayaan Natal dengan tema "Terang Dunia Telah Datang" - 19:00-21:00 WIB',
                'deskripsi' => 'Perayaan Natal yang meriah dengan tema "Terang Dunia Telah Datang" berdasarkan Yohanes 8:12. Waktu: 19:00-21:00 WIB. Akan ada drama Natal oleh anak-anak Sekolah Minggu, paduan suara gabungan, dan pesan Natal yang menginspirasi. Setelah ibadah akan ada ramah tamah dan pembagian bingkisan Natal.'
            ],

            // Tahun Baru
            [
                'tanggal' => Carbon::create(date('Y') + 1, 1, 1),
                'judul' => 'Ibadah Tahun Baru - "Langkah Baru dalam Iman"',
                'kategori' => 'offline',
                'thumbnail' => null, // Akan menggunakan default image
                'location_url' => 'https://maps.google.com/?q=GKI+Martadireja+Purwokerto',
                'keterangan_singkat' => 'Ibadah syukur menyambut tahun baru dengan komitmen iman yang baru - 19:00-21:30 WIB',
                'deskripsi' => 'Ibadah syukur menyambut tahun baru dengan tema "Langkah Baru dalam Iman". Waktu: 19:00-21:30 WIB. Akan ada refleksi tahun yang berlalu, penetapan visi dan misi jemaat untuk tahun baru, dan komitmen bersama. Ibadah akan ditutup dengan doa syafaat dan nyanyian pujian.'
            ]
        ];

        foreach ($agendas as $agendaData) {
            // Skip if date is in the past (except for current year events)
            if ($agendaData['tanggal']->isPast() && $agendaData['tanggal']->year == date('Y')) {
                continue;
            }

            Agenda::create($agendaData);
        }

        $this->command->info('Agenda seeder completed successfully!');
        $this->command->info('Created agenda records for upcoming events.');
    }
}