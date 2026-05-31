<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class KatekisasiPendetaSeeder extends Seeder
{
    /**
     * Seed only Katekisasi and Pendeta data.
     */
    public function run(): void
    {
        $this->call([
            PendetaSeeder::class,
            KatekisasiSeeder::class,
        ]);

        $this->command->info('✅ Katekisasi and Pendeta seeding completed!');
    }
}
