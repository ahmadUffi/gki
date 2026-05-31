<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\MemberProfile;
use Illuminate\Support\Facades\Hash;

class MemberSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $members = [
            [
                'full_name' => 'Budi Santoso',
                'email' => 'budi.santoso@email.com',
                'whatsapp_number' => '082134567891',
                'gender' => 'Laki-laki',
                'birth_place' => 'Jakarta',
                'birth_date' => '1985-05-15',
            ],
            [
                'full_name' => 'Siti Rahayu',
                'email' => 'siti.rahayu@email.com',
                'whatsapp_number' => '082134567892',
                'gender' => 'Perempuan',
                'birth_place' => 'Bandung',
                'birth_date' => '1990-08-20',
            ],
            [
                'full_name' => 'Ahmad Wijaya',
                'email' => 'ahmad.wijaya@email.com',
                'whatsapp_number' => '082134567893',
                'gender' => 'Laki-laki',
                'birth_place' => 'Surabaya',
                'birth_date' => '1988-03-10',
            ],
            [
                'full_name' => 'Maria Magdalena',
                'email' => 'maria.m@email.com',
                'whatsapp_number' => '082134567894',
                'gender' => 'Perempuan',
                'birth_place' => 'Yogyakarta',
                'birth_date' => '1992-11-25',
            ],
            [
                'full_name' => 'Yohanes Paulus',
                'email' => 'yohanes.p@email.com',
                'whatsapp_number' => '082134567895',
                'gender' => 'Laki-laki',
                'birth_place' => 'Semarang',
                'birth_date' => '1987-07-30',
            ],
            [
                'full_name' => 'Petrus Simon',
                'email' => 'petrus.s@email.com',
                'whatsapp_number' => '082134567896',
                'gender' => 'Laki-laki',
                'birth_place' => 'Solo',
                'birth_date' => '1991-02-14',
            ],
            [
                'full_name' => 'Elisabeth Ruth',
                'email' => 'elisabeth.r@email.com',
                'whatsapp_number' => '082134567897',
                'gender' => 'Perempuan',
                'birth_place' => 'Malang',
                'birth_date' => '1989-09-05',
            ],
            [
                'full_name' => 'Stefanus Martir',
                'email' => 'stefanus.m@email.com',
                'whatsapp_number' => '082134567898',
                'gender' => 'Laki-laki',
                'birth_place' => 'Purwokerto',
                'birth_date' => '1986-12-01',
            ],
            [
                'full_name' => 'Debora Hakim',
                'email' => 'debora.h@email.com',
                'whatsapp_number' => '082134567899',
                'gender' => 'Perempuan',
                'birth_place' => 'Cilacap',
                'birth_date' => '1993-04-18',
            ],
            [
                'full_name' => 'Timotius Paulus',
                'email' => 'timotius.p@email.com',
                'whatsapp_number' => '082134567800',
                'gender' => 'Laki-laki',
                'birth_place' => 'Banyumas',
                'birth_date' => '1990-06-22',
            ],
            [
                'full_name' => 'Rut Naomi',
                'email' => 'rut.n@email.com',
                'whatsapp_number' => '082134567801',
                'gender' => 'Perempuan',
                'birth_place' => 'Kebumen',
                'birth_date' => '1988-10-12',
            ],
            [
                'full_name' => 'Daniel Hakim',
                'email' => 'daniel.h@email.com',
                'whatsapp_number' => '082134567802',
                'gender' => 'Laki-laki',
                'birth_place' => 'Wonosobo',
                'birth_date' => '1985-01-08',
            ],
            [
                'full_name' => 'Ester Permata',
                'email' => 'ester.p@email.com',
                'whatsapp_number' => '082134567803',
                'gender' => 'Perempuan',
                'birth_place' => 'Magelang',
                'birth_date' => '1991-08-15',
            ],
            [
                'full_name' => 'Musa Pemimpin',
                'email' => 'musa.p@email.com',
                'whatsapp_number' => '082134567804',
                'gender' => 'Laki-laki',
                'birth_place' => 'Temanggung',
                'birth_date' => '1987-03-20',
            ],
            [
                'full_name' => 'Sara Ibrahim',
                'email' => 'sara.i@email.com',
                'whatsapp_number' => '082134567805',
                'gender' => 'Perempuan',
                'birth_place' => 'Purbalingga',
                'birth_date' => '1992-05-28',
            ],
            [
                'full_name' => 'Abraham Iman',
                'email' => 'abraham.i@email.com',
                'whatsapp_number' => '082134567806',
                'gender' => 'Laki-laki',
                'birth_place' => 'Banjarnegara',
                'birth_date' => '1986-11-10',
            ],
            [
                'full_name' => 'Hana Samuel',
                'email' => 'hana.s@email.com',
                'whatsapp_number' => '082134567807',
                'gender' => 'Perempuan',
                'birth_place' => 'Pekalongan',
                'birth_date' => '1990-07-03',
            ],
            [
                'full_name' => 'Samuel Nabi',
                'email' => 'samuel.n@email.com',
                'whatsapp_number' => '082134567808',
                'gender' => 'Laki-laki',
                'birth_place' => 'Tegal',
                'birth_date' => '1989-02-25',
            ],
            [
                'full_name' => 'Lidia Penjual',
                'email' => 'lidia.p@email.com',
                'whatsapp_number' => '082134567809',
                'gender' => 'Perempuan',
                'birth_place' => 'Brebes',
                'birth_date' => '1993-09-17',
            ],
            [
                'full_name' => 'Paulus Rasul',
                'email' => 'paulus.r@email.com',
                'whatsapp_number' => '082134567810',
                'gender' => 'Laki-laki',
                'birth_place' => 'Pemalang',
                'birth_date' => '1988-04-12',
            ],
            [
                'full_name' => 'Priskila Aquila',
                'email' => 'priskila.a@email.com',
                'whatsapp_number' => '082134567811',
                'gender' => 'Perempuan',
                'birth_place' => 'Batang',
                'birth_date' => '1991-12-05',
            ],
            [
                'full_name' => 'Lukas Dokter',
                'email' => 'lukas.d@email.com',
                'whatsapp_number' => '082134567812',
                'gender' => 'Laki-laki',
                'birth_place' => 'Kendal',
                'birth_date' => '1987-06-18',
            ],
            [
                'full_name' => 'Marta Pelayan',
                'email' => 'marta.p@email.com',
                'whatsapp_number' => '082134567813',
                'gender' => 'Perempuan',
                'birth_place' => 'Demak',
                'birth_date' => '1990-10-22',
            ],
            [
                'full_name' => 'Lazarus Sahabat',
                'email' => 'lazarus.s@email.com',
                'whatsapp_number' => '082134567814',
                'gender' => 'Laki-laki',
                'birth_place' => 'Kudus',
                'birth_date' => '1986-08-30',
            ],
            [
                'full_name' => 'Tabita Dermawan',
                'email' => 'tabita.d@email.com',
                'whatsapp_number' => '082134567815',
                'gender' => 'Perempuan',
                'birth_place' => 'Jepara',
                'birth_date' => '1992-03-14',
            ],
            [
                'full_name' => 'Barnabas Penghibur',
                'email' => 'barnabas.p@email.com',
                'whatsapp_number' => '082134567816',
                'gender' => 'Laki-laki',
                'birth_place' => 'Pati',
                'birth_date' => '1989-11-08',
            ],
            [
                'full_name' => 'Febe Diaken',
                'email' => 'febe.d@email.com',
                'whatsapp_number' => '082134567817',
                'gender' => 'Perempuan',
                'birth_place' => 'Rembang',
                'birth_date' => '1991-05-20',
            ],
            [
                'full_name' => 'Silas Penyanyi',
                'email' => 'silas.p@email.com',
                'whatsapp_number' => '082134567818',
                'gender' => 'Laki-laki',
                'birth_place' => 'Blora',
                'birth_date' => '1988-01-25',
            ],
            [
                'full_name' => 'Eunice Ibu',
                'email' => 'eunice.i@email.com',
                'whatsapp_number' => '082134567819',
                'gender' => 'Perempuan',
                'birth_place' => 'Grobogan',
                'birth_date' => '1987-07-11',
            ],
            [
                'full_name' => 'Apolos Pengajar',
                'email' => 'apolos.p@email.com',
                'whatsapp_number' => '082134567820',
                'gender' => 'Laki-laki',
                'birth_place' => 'Sragen',
                'birth_date' => '1990-09-03',
            ],
            [
                'full_name' => 'Lois Nenek',
                'email' => 'lois.n@email.com',
                'whatsapp_number' => '082134567821',
                'gender' => 'Perempuan',
                'birth_place' => 'Boyolali',
                'birth_date' => '1985-12-16',
            ],
            [
                'full_name' => 'Titus Pembantu',
                'email' => 'titus.p@email.com',
                'whatsapp_number' => '082134567822',
                'gender' => 'Laki-laki',
                'birth_place' => 'Klaten',
                'birth_date' => '1993-04-28',
            ],
            [
                'full_name' => 'Yulia Saudara',
                'email' => 'yulia.s@email.com',
                'whatsapp_number' => '082134567823',
                'gender' => 'Perempuan',
                'birth_place' => 'Sukoharjo',
                'birth_date' => '1989-08-07',
            ],
            [
                'full_name' => 'Markus Injil',
                'email' => 'markus.i@email.com',
                'whatsapp_number' => '082134567824',
                'gender' => 'Laki-laki',
                'birth_place' => 'Wonogiri',
                'birth_date' => '1991-02-19',
            ],
            [
                'full_name' => 'Salome Ibu',
                'email' => 'salome.i@email.com',
                'whatsapp_number' => '082134567825',
                'gender' => 'Perempuan',
                'birth_place' => 'Karanganyar',
                'birth_date' => '1986-10-31',
            ],
        ];

        $cities = ['Purwokerto', 'Jakarta', 'Bandung', 'Surabaya', 'Yogyakarta', 'Semarang'];
        $maritalStatuses = ['Belum Menikah', 'Menikah', 'Duda', 'Janda'];
        $educations = ['SD', 'SMP', 'SMA', 'D3', 'S1', 'S2', 'S3'];
        $occupations = ['Pegawai Swasta', 'PNS', 'Wiraswasta', 'Guru', 'Dokter', 'Pengacara', 'Mahasiswa', 'Ibu Rumah Tangga'];

        foreach ($members as $index => $memberData) {
            // Create user
            $user = User::create([
                'name' => $memberData['full_name'], // Add name field
                'full_name' => $memberData['full_name'],
                'email' => $memberData['email'],
                'whatsapp_number' => $memberData['whatsapp_number'],
                'password' => Hash::make('password123'),
                'role' => 'member',
                'status' => 'approved',
                'account_approved_by' => 1, // Assuming admin ID is 1
                'account_approved_at' => now()->subDays(rand(1, 90)),
            ]);

            // Create member profile
            MemberProfile::create([
                'user_id' => $user->id,
                'nik' => '3302' . str_pad($index + 1, 12, '0', STR_PAD_LEFT),
                'birth_date' => $memberData['birth_date'],
                'birth_place' => $memberData['birth_place'],
                'gender' => $memberData['gender'],
                'address' => 'Jl. Contoh No. ' . ($index + 1) . ', RT 01/RW 02',
                'city' => $cities[array_rand($cities)],
                'province' => 'Jawa Tengah',
                'postal_code' => '53100',
                'marital_status' => $maritalStatuses[array_rand($maritalStatuses)],
                'spouse_name' => rand(0, 1) ? 'Pasangan ' . $memberData['full_name'] : null,
                'father_name' => 'Ayah ' . $memberData['full_name'],
                'mother_name' => 'Ibu ' . $memberData['full_name'],
                'baptism_place' => 'GKI ' . $cities[array_rand($cities)],
                'baptism_date' => date('Y-m-d', strtotime($memberData['birth_date'] . ' +10 years')),
                'sidi_place' => 'GKI ' . $cities[array_rand($cities)],
                'sidi_date' => date('Y-m-d', strtotime($memberData['birth_date'] . ' +15 years')),
                'previous_church' => rand(0, 1) ? 'GKI ' . $cities[array_rand($cities)] : null,
                'education' => $educations[array_rand($educations)],
                'occupation' => $occupations[array_rand($occupations)],
                'profile_approved' => true,
            ]);
        }

        $this->command->info('Successfully created ' . count($members) . ' members with profiles!');
    }
}
