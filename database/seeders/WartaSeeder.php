<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Warta;
use Carbon\Carbon;

class WartaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $wartas = [
            [
                'judul_warta' => 'Warta Jemaat Januari 2024 - "Tahun Pembaruan"',
                'pdf_warta' => 'warta/warta-januari-2024.pdf',
                'deskripsi_warta' => 'Warta jemaat bulan Januari 2024 dengan tema "Tahun Pembaruan". Berisi renungan bulanan, jadwal kegiatan, laporan keuangan, dan profil pelayan baru. Juga memuat artikel tentang resolusi Kristen dan testimoni jemaat tentang berkat Tuhan di tahun yang lalu.',
                'created_at' => Carbon::create(2024, 1, 1),
                'updated_at' => Carbon::create(2024, 1, 1),
            ],
            [
                'judul_warta' => 'Warta Jemaat Februari 2024 - "Kasih dalam Keluarga"',
                'pdf_warta' => 'warta/warta-februari-2024.pdf',
                'deskripsi_warta' => 'Warta jemaat bulan Februari 2024 dengan tema "Kasih dalam Keluarga" menyambut bulan kasih. Berisi artikel tentang membangun keluarga Kristen yang harmonis, tips parenting Kristen, dan jadwal kegiatan Valentine untuk pasangan muda. Juga memuat laporan kegiatan bakti sosial dan rencana retreat keluarga.',
                'created_at' => Carbon::create(2024, 2, 1),
                'updated_at' => Carbon::create(2024, 2, 1),
            ],
            [
                'judul_warta' => 'Warta Jemaat Maret 2024 - "Persiapan Paskah"',
                'pdf_warta' => 'warta/warta-maret-2024.pdf',
                'deskripsi_warta' => 'Warta jemaat bulan Maret 2024 dengan tema "Persiapan Paskah". Memuat jadwal ibadah Minggu Palma, Kamis Putih, Jumat Agung, dan Paskah. Berisi renungan tentang makna penderitaan dan kebangkitan Kristus, serta persiapan hati menyambut Paskah. Juga ada info kegiatan sosial Paskah untuk anak yatim.',
                'created_at' => Carbon::create(2024, 3, 1),
                'updated_at' => Carbon::create(2024, 3, 1),
            ],
            [
                'judul_warta' => 'Warta Jemaat April 2024 - "Sukacita Kebangkitan"',
                'pdf_warta' => 'warta/warta-april-2024.pdf',
                'deskripsi_warta' => 'Warta jemaat bulan April 2024 dengan tema "Sukacita Kebangkitan" merayakan Paskah. Berisi laporan perayaan Paskah, testimoni jemaat tentang pengalaman kebangkitan dalam hidup mereka, dan artikel tentang hidup dalam kemenangan Kristus. Juga memuat jadwal kegiatan pasca-Paskah dan rencana program pemuridan.',
                'created_at' => Carbon::create(2024, 4, 1),
                'updated_at' => Carbon::create(2024, 4, 1),
            ],
            [
                'judul_warta' => 'Warta Jemaat Mei 2024 - "Hari Ibu dan Keluarga"',
                'pdf_warta' => 'warta/warta-mei-2024.pdf',
                'deskripsi_warta' => 'Warta jemaat bulan Mei 2024 dengan tema "Hari Ibu dan Keluarga". Berisi artikel khusus tentang peran ibu dalam keluarga Kristen, profil ibu-ibu teladan di jemaat, dan jadwal perayaan Hari Ibu. Juga memuat tips mendidik anak dalam iman dan laporan kegiatan persekutuan wanita.',
                'created_at' => Carbon::create(2024, 5, 1),
                'updated_at' => Carbon::create(2024, 5, 1),
            ],
            [
                'judul_warta' => 'Warta Jemaat Juni 2024 - "Hari Anak dan Pendidikan"',
                'pdf_warta' => 'warta/warta-juni-2024.pdf',
                'deskripsi_warta' => 'Warta jemaat bulan Juni 2024 dengan tema "Hari Anak dan Pendidikan". Memuat artikel tentang pendidikan Kristen untuk anak, laporan kegiatan Sekolah Minggu, dan rencana program liburan anak. Berisi juga profil guru-guru Sekolah Minggu dan tips orang tua mendampingi anak di masa liburan.',
                'created_at' => Carbon::create(2024, 6, 1),
                'updated_at' => Carbon::create(2024, 6, 1),
            ],
            [
                'judul_warta' => 'Warta Jemaat Juli 2024 - "Liburan yang Bermakna"',
                'pdf_warta' => 'warta/warta-juli-2024.pdf',
                'deskripsi_warta' => 'Warta jemaat bulan Juli 2024 dengan tema "Liburan yang Bermakna". Berisi tips berlibur bersama keluarga dengan tetap menjaga nilai-nilai Kristen, jadwal kegiatan liburan gereja, dan program camp anak dan remaja. Juga memuat artikel tentang menikmati ciptaan Tuhan dan testimoni jemaat tentang pengalaman liburan yang berkesan.',
                'created_at' => Carbon::create(2024, 7, 1),
                'updated_at' => Carbon::create(2024, 7, 1),
            ],
            [
                'judul_warta' => 'Warta Jemaat Agustus 2024 - "Kemerdekaan dalam Kristus"',
                'pdf_warta' => 'warta/warta-agustus-2024.pdf',
                'deskripsi_warta' => 'Warta jemaat bulan Agustus 2024 dengan tema "Kemerdekaan dalam Kristus" menyambut HUT RI. Berisi renungan tentang makna kemerdekaan sejati dalam Kristus, artikel tentang peran orang Kristen dalam berbangsa, dan laporan kegiatan sosial untuk masyarakat. Juga memuat doa untuk bangsa dan negara.',
                'created_at' => Carbon::create(2024, 8, 1),
                'updated_at' => Carbon::create(2024, 8, 1),
            ],
            [
                'judul_warta' => 'Warta Jemaat September 2024 - "Kembali ke Sekolah"',
                'pdf_warta' => 'warta/warta-september-2024.pdf',
                'deskripsi_warta' => 'Warta jemaat bulan September 2024 dengan tema "Kembali ke Sekolah". Memuat doa untuk tahun ajaran baru, tips orang tua mendampingi anak di sekolah, dan program beasiswa untuk anak kurang mampu. Berisi juga artikel tentang menjadi saksi Kristus di lingkungan sekolah dan kampus.',
                'created_at' => Carbon::create(2024, 9, 1),
                'updated_at' => Carbon::create(2024, 9, 1),
            ],
            [
                'judul_warta' => 'Warta Jemaat Oktober 2024 - "Bulan Misi dan Penginjilan"',
                'pdf_warta' => 'warta/warta-oktober-2024.pdf',
                'deskripsi_warta' => 'Warta jemaat bulan Oktober 2024 dengan tema "Bulan Misi dan Penginjilan". Berisi artikel tentang panggilan setiap orang percaya untuk bermisi, laporan kegiatan penginjilan, dan profil misionaris yang didukung jemaat. Juga memuat jadwal kegiatan KKR dan program pelatihan penginjilan personal.',
                'created_at' => Carbon::create(2024, 10, 1),
                'updated_at' => Carbon::create(2024, 10, 1),
            ],
            [
                'judul_warta' => 'Warta Jemaat November 2024 - "Syukur dan Persembahan"',
                'pdf_warta' => 'warta/warta-november-2024.pdf',
                'deskripsi_warta' => 'Warta jemaat bulan November 2024 dengan tema "Syukur dan Persembahan". Memuat artikel tentang hidup bersyukur dalam segala keadaan, laporan keuangan jemaat, dan rencana program akhir tahun. Berisi juga testimoni jemaat tentang berkat Tuhan sepanjang tahun dan ajakan untuk berkomitmen dalam persembahan.',
                'created_at' => Carbon::create(2024, 11, 1),
                'updated_at' => Carbon::create(2024, 11, 1),
            ],
            [
                'judul_warta' => 'Warta Jemaat Desember 2024 - "Natal: Kasih Allah Nyata"',
                'pdf_warta' => 'warta/warta-desember-2024.pdf',
                'deskripsi_warta' => 'Warta jemaat bulan Desember 2024 dengan tema "Natal: Kasih Allah Nyata". Berisi renungan Advent, jadwal lengkap perayaan Natal, dan artikel tentang makna sejati Natal. Memuat juga laporan kegiatan sosial Natal, program bagi-bagi hadiah untuk anak yatim, dan refleksi tahun 2024 serta harapan untuk tahun 2025.',
                'created_at' => Carbon::create(2024, 12, 1),
                'updated_at' => Carbon::create(2024, 12, 1),
            ],

            // Warta Edisi Khusus
            [
                'judul_warta' => 'Warta Khusus - HUT Gereja ke-25',
                'pdf_warta' => 'warta/warta-hut-gereja-25.pdf',
                'deskripsi_warta' => 'Warta edisi khusus memperingati HUT GKI Martadireja yang ke-25. Berisi sejarah berdirinya gereja, profil pendiri dan gembala-gembala yang pernah melayani, testimoni jemaat senior, dan foto-foto bersejarah. Juga memuat visi dan misi gereja untuk 25 tahun ke depan serta rencana pembangunan gedung baru.',
                'created_at' => Carbon::now()->subMonths(6),
                'updated_at' => Carbon::now()->subMonths(6),
            ],
            [
                'judul_warta' => 'Warta Khusus - Laporan Retreat Jemaat 2024',
                'pdf_warta' => 'warta/warta-retreat-2024.pdf',
                'deskripsi_warta' => 'Warta edisi khusus berisi laporan lengkap Retreat Jemaat 2024 di Batu, Malang dengan tema "Pembaruan Rohani untuk Kehidupan yang Berbuah". Memuat foto-foto kegiatan, testimoni peserta, materi renungan, dan komitmen bersama hasil retreat. Juga berisi rencana tindak lanjut dan program pemuridan pasca-retreat.',
                'created_at' => Carbon::now()->subMonths(3),
                'updated_at' => Carbon::now()->subMonths(3),
            ],
            [
                'judul_warta' => 'Warta Khusus - Panduan Ibadah Online',
                'pdf_warta' => 'warta/warta-panduan-online.pdf',
                'deskripsi_warta' => 'Warta edisi khusus berisi panduan lengkap mengikuti ibadah online, cara mengakses live streaming, tips beribadah di rumah bersama keluarga, dan jadwal ibadah online. Juga memuat tutorial penggunaan aplikasi gereja, cara memberikan persembahan online, dan tips menjaga spiritualitas di era digital.',
                'created_at' => Carbon::now()->subMonths(8),
                'updated_at' => Carbon::now()->subMonths(8),
            ]
        ];

        foreach ($wartas as $wartaData) {
            Warta::create($wartaData);
        }

        $this->command->info('Warta seeder completed successfully!');
        $this->command->info('Created ' . count($wartas) . ' warta records.');
    }
}