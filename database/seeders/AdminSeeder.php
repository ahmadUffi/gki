<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Check if admin already exists
        $adminEmail = env('ADMIN_EMAIL', 'admin@gkimartadireja.com');
        
        $existingAdmin = User::where('email', $adminEmail)->first();
        
        if ($existingAdmin) {
            $this->command->info('Admin account already exists. Skipping...');
            return;
        }

        // Create admin account from .env credentials
        User::create([
            'name' => env('ADMIN_NAME', 'Administrator'),
            'full_name' => env('ADMIN_NAME', 'Administrator'),
            'email' => $adminEmail,
            'whatsapp_number' => env('ADMIN_WHATSAPP', null),
            'password' => Hash::make(env('ADMIN_PASSWORD', 'password')),
            'role' => 'admin',
            'status' => 'approved',
            'account_approved_at' => now(),
            'email_verified_at' => now(),
        ]);

        $this->command->info('Admin account created successfully!');
        $this->command->info('Email: ' . $adminEmail);
    }
}
