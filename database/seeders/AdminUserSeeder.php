<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            'name' => 'Admin GKI Martadireja',
            'full_name' => 'Admin GKI Martadireja',
            'email' => 'admin@gkimartadireja.org',
            'whatsapp_number' => '081234567890',
            'password' => Hash::make('admin123'),
            'role' => 'admin',
            'status' => 'approved',
            'email_verified_at' => now(),
        ]);

        User::create([
            'name' => 'Test User',
            'full_name' => 'Test User Member',
            'email' => 'user@gkimartadireja.org',
            'whatsapp_number' => '081234567891',
            'password' => Hash::make('user123'),
            'role' => 'member',
            'status' => 'approved',
            'email_verified_at' => now(),
        ]);
    }
}
