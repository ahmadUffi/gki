<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class SettingsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Clear existing settings
        DB::table('settings')->truncate();

        $settings = [
            // Homepage Group
            [
                'key' => 'homepage.hero_background',
                'value' => null,
                'type' => 'image',
                'group' => 'homepage',
                'description' => 'Background image for homepage hero section',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'homepage.church_interior_photo',
                'value' => null,
                'type' => 'image',
                'group' => 'homepage',
                'description' => 'Church interior photo displayed on homepage',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'homepage.pastor_photo',
                'value' => null,
                'type' => 'image',
                'group' => 'homepage',
                'description' => 'Pastor photo displayed on homepage',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'homepage.pastor_name',
                'value' => 'Pdt. [Nama Pendeta]',
                'type' => 'text',
                'group' => 'homepage',
                'description' => 'Pastor name displayed on homepage',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'homepage.pastor_quote',
                'value' => 'Selamat datang di website GKI. Kami mengundang Anda untuk bersama-sama bertumbuh dalam iman dan kasih Kristus.',
                'type' => 'textarea',
                'group' => 'homepage',
                'description' => 'Pastor quote displayed on homepage',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'homepage.pastor_bible_verse',
                'value' => 'Yohanes 3:16',
                'type' => 'text',
                'group' => 'homepage',
                'description' => 'Bible verse reference displayed with pastor quote',
                'created_at' => now(),
                'updated_at' => now(),
            ],

            // Footer Group
            [
                'key' => 'footer.youtube_url',
                'value' => null,
                'type' => 'url',
                'group' => 'footer',
                'description' => 'YouTube channel URL',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'footer.instagram_url',
                'value' => null,
                'type' => 'url',
                'group' => 'footer',
                'description' => 'Instagram profile URL',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'footer.facebook_url',
                'value' => null,
                'type' => 'url',
                'group' => 'footer',
                'description' => 'Facebook page URL',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'footer.phone_number',
                'value' => '(0274) 123456',
                'type' => 'phone',
                'group' => 'footer',
                'description' => 'Contact phone number displayed in footer',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'footer.email',
                'value' => 'info@gki.or.id',
                'type' => 'email',
                'group' => 'footer',
                'description' => 'Contact email address displayed in footer',
                'created_at' => now(),
                'updated_at' => now(),
            ],

            // Donation Group
            [
                'key' => 'donation.address',
                'value' => 'Jl. Contoh No. 123, Yogyakarta 55281',
                'type' => 'textarea',
                'group' => 'donation',
                'description' => 'Church physical address for donation page',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'donation.service_hours',
                'value' => 'Senin - Jumat: 08.00 - 16.00 WIB',
                'type' => 'text',
                'group' => 'donation',
                'description' => 'Church service hours for donation page',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'donation.phone_number',
                'value' => '(0274) 123456',
                'type' => 'phone',
                'group' => 'donation',
                'description' => 'Contact phone number for donation inquiries',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'donation.whatsapp_number',
                'value' => '081234567890',
                'type' => 'phone',
                'group' => 'donation',
                'description' => 'WhatsApp number for donation inquiries',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'donation.email',
                'value' => 'donasi@gki.or.id',
                'type' => 'email',
                'group' => 'donation',
                'description' => 'Email address for donation inquiries',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'donation.qr_code',
                'value' => null,
                'type' => 'image',
                'group' => 'donation',
                'description' => 'QR code image for direct bank transfer',
                'created_at' => now(),
                'updated_at' => now(),
            ],

            // Thumbnail Group
            [
                'key' => 'thumbnail.visi_misi',
                'value' => null,
                'type' => 'image',
                'group' => 'thumbnail',
                'description' => 'Thumbnail image for Visi & Misi page',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'thumbnail.sejarah',
                'value' => null,
                'type' => 'image',
                'group' => 'thumbnail',
                'description' => 'Thumbnail image for Sejarah page',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'thumbnail.struktur_organisasi',
                'value' => null,
                'type' => 'image',
                'group' => 'thumbnail',
                'description' => 'Thumbnail image for Struktur Organisasi page',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'thumbnail.warta',
                'value' => null,
                'type' => 'image',
                'group' => 'thumbnail',
                'description' => 'Thumbnail image for Warta page',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'thumbnail.agenda',
                'value' => null,
                'type' => 'image',
                'group' => 'thumbnail',
                'description' => 'Thumbnail image for Agenda page',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'thumbnail.katekisasi',
                'value' => null,
                'type' => 'image',
                'group' => 'thumbnail',
                'description' => 'Thumbnail image for Katekisasi page',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'thumbnail.atestasi',
                'value' => null,
                'type' => 'image',
                'group' => 'thumbnail',
                'description' => 'Thumbnail image for Atestasi page',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ];

        DB::table('settings')->insert($settings);
    }
}
