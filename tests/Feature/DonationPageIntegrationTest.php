<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\Setting;
use App\Models\BankAccount;
use Illuminate\Foundation\Testing\RefreshDatabase;

class DonationPageIntegrationTest extends TestCase
{
    use RefreshDatabase;

    /** @test */
    public function donation_page_loads_with_default_settings_when_no_settings_exist()
    {
        $response = $this->get('/donasi');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Donasi/Index')
            ->has('donationSettings')
            ->has('bankAccounts')
        );
    }

    /** @test */
    public function donation_page_uses_donation_settings_when_configured()
    {
        // Create donation settings
        Setting::create([
            'key' => 'donation.address',
            'value' => 'Test Address 123',
            'type' => 'textarea',
            'group' => 'donation',
        ]);

        Setting::create([
            'key' => 'donation.service_hours',
            'value' => 'Monday - Friday: 9AM - 5PM',
            'type' => 'text',
            'group' => 'donation',
        ]);

        Setting::create([
            'key' => 'donation.phone_number',
            'value' => '123-456-7890',
            'type' => 'phone',
            'group' => 'donation',
        ]);

        Setting::create([
            'key' => 'donation.whatsapp_number',
            'value' => '0812-3456-7890',
            'type' => 'phone',
            'group' => 'donation',
        ]);

        Setting::create([
            'key' => 'donation.email',
            'value' => 'donation@test.com',
            'type' => 'email',
            'group' => 'donation',
        ]);

        $response = $this->get('/donasi');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Donasi/Index')
            ->has('donationSettings')
            ->where('donationSettings', fn ($settings) => 
                $settings['donation.address'] === 'Test Address 123' &&
                $settings['donation.service_hours'] === 'Monday - Friday: 9AM - 5PM' &&
                $settings['donation.phone_number'] === '123-456-7890' &&
                $settings['donation.whatsapp_number'] === '0812-3456-7890' &&
                $settings['donation.email'] === 'donation@test.com'
            )
        );
    }

    /** @test */
    public function donation_page_displays_bank_accounts_from_database()
    {
        // Create bank accounts
        BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'BCA',
            'account_holder_name' => 'GKI Martadireja',
            'category' => 'Operasional',
            'display_order' => 1,
        ]);

        BankAccount::create([
            'account_number' => '0987654321',
            'bank_name' => 'Mandiri',
            'account_holder_name' => 'GKI Martadireja',
            'category' => 'Pembangunan & Pemeliharaan',
            'display_order' => 2,
        ]);

        BankAccount::create([
            'account_number' => '5555555555',
            'bank_name' => 'BNI',
            'account_holder_name' => 'GKI Martadireja',
            'category' => 'Bejana Kasih',
            'display_order' => 3,
        ]);

        $response = $this->get('/donasi');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Donasi/Index')
            ->has('bankAccounts', 3)
            ->where('bankAccounts.0.bank', 'BCA')
            ->where('bankAccounts.0.type', 'Operasional')
            ->where('bankAccounts.0.number', '1234567890')
            ->where('bankAccounts.1.bank', 'Mandiri')
            ->where('bankAccounts.1.type', 'Pembangunan & Pemeliharaan')
            ->where('bankAccounts.2.bank', 'BNI')
            ->where('bankAccounts.2.type', 'Bejana Kasih')
        );
    }

    /** @test */
    public function donation_page_groups_bank_accounts_by_category()
    {
        // Create multiple accounts in same category
        BankAccount::create([
            'account_number' => '1111111111',
            'bank_name' => 'BCA',
            'account_holder_name' => 'GKI Martadireja',
            'category' => 'Operasional',
            'display_order' => 1,
        ]);

        BankAccount::create([
            'account_number' => '2222222222',
            'bank_name' => 'Mandiri',
            'account_holder_name' => 'GKI Martadireja',
            'category' => 'Operasional',
            'display_order' => 2,
        ]);

        $response = $this->get('/donasi');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Donasi/Index')
            ->has('bankAccounts', 2)
            ->where('bankAccounts.0.type', 'Operasional')
            ->where('bankAccounts.1.type', 'Operasional')
        );
    }

    /** @test */
    public function donation_page_handles_missing_qr_code_gracefully()
    {
        // Don't create QR code setting
        $response = $this->get('/donasi');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Donasi/Index')
            ->has('donationSettings')
        );
    }

    /** @test */
    public function donation_page_displays_qr_code_when_configured()
    {
        Setting::create([
            'key' => 'donation.qr_code',
            'value' => 'settings/donation/qr_code_test.png',
            'type' => 'image',
            'group' => 'donation',
        ]);

        $response = $this->get('/donasi');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Donasi/Index')
            ->has('donationSettings')
            ->where('donationSettings', fn ($settings) => 
                $settings['donation.qr_code'] === 'settings/donation/qr_code_test.png'
            )
        );
    }
}
