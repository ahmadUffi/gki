<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Call seeders in order
        $this->call([
            AdminSeeder::class, // Admin from .env
            AdminUserSeeder::class,
            MemberSeeder::class,
            PendetaSeeder::class, // Pendeta data
            AtestasiSeeder::class,
            KatekisasiSeeder::class, // Katekisasi data
            AgendaSeeder::class, // Agenda kegiatan gereja
            WartaSeeder::class, // Warta jemaat bulanan
        ]);
    }
}
