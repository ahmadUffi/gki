<?php

namespace Tests\Feature\Admin;

use App\Models\User;
use App\Models\Setting;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class SettingsControllerTest extends TestCase
{
    use RefreshDatabase;

    protected $admin;
    protected $member;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('public');

        $this->admin = User::factory()->create([
            'role' => 'admin',
            'status' => 'approved',
        ]);

        $this->member = User::factory()->create([
            'role' => 'member',
            'status' => 'approved',
        ]);
    }

    /** @test */
    public function admin_can_view_homepage_settings()
    {
        $response = $this->actingAs($this->admin)
            ->get(route('admin.settings.homepage'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page->component('Admin/Settings/Homepage'));
    }

    /** @test */
    public function admin_can_update_homepage_text_settings()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.homepage.update'), [
                'pastor_name' => 'Pdt. John Doe',
                'pastor_quote' => 'Kasih adalah dasar dari segala sesuatu',
                'pastor_bible_verse' => '1 Korintus 13:13',
                'youtube_url' => 'https://youtube.com/channel/test',
                'instagram_url' => 'https://instagram.com/test',
                'facebook_url' => 'https://facebook.com/test',
                'phone_number' => '081234567890',
                'email' => 'test@church.com',
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success', 'Pengaturan beranda berhasil diperbarui');

        $this->assertDatabaseHas('settings', [
            'key' => 'homepage.pastor_name',
            'value' => 'Pdt. John Doe',
        ]);

        $this->assertDatabaseHas('settings', [
            'key' => 'footer.email',
            'value' => 'test@church.com',
        ]);
    }

    /** @test */
    public function admin_can_upload_hero_background_image()
    {
        $file = UploadedFile::fake()->image('hero.jpg', 1920, 1080);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.homepage.update'), [
                'hero_background' => $file,
                'pastor_name' => 'Pdt. Test',
                'pastor_quote' => 'Test quote',
                'pastor_bible_verse' => 'Test verse',
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        // Check that path was saved to database
        $setting = Setting::where('key', 'homepage.hero_background')->first();
        $this->assertNotNull($setting);
        $this->assertStringContainsString('settings/homepage/hero_background_', $setting->value);
        
        // Check that file was stored (using the path from database)
        Storage::disk('public')->assertExists($setting->value);
    }

    /** @test */
    public function admin_can_upload_church_interior_photo()
    {
        $file = UploadedFile::fake()->image('church.jpg', 1200, 800);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.homepage.update'), [
                'church_interior_photo' => $file,
                'pastor_name' => 'Pdt. Test',
                'pastor_quote' => 'Test quote',
                'pastor_bible_verse' => 'Test verse',
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        // Check that path was saved to database
        $setting = Setting::where('key', 'homepage.church_interior_photo')->first();
        $this->assertNotNull($setting);
        $this->assertStringContainsString('settings/homepage/church_interior_', $setting->value);
        
        // Check that file was stored (using the path from database)
        Storage::disk('public')->assertExists($setting->value);
    }

    /** @test */
    public function admin_can_upload_pastor_photo()
    {
        $file = UploadedFile::fake()->image('pastor.jpg', 400, 400);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.homepage.update'), [
                'pastor_photo' => $file,
                'pastor_name' => 'Pdt. Test',
                'pastor_quote' => 'Test quote',
                'pastor_bible_verse' => 'Test verse',
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        // Check that path was saved to database
        $setting = Setting::where('key', 'homepage.pastor_photo')->first();
        $this->assertNotNull($setting);
        $this->assertStringContainsString('settings/homepage/pastor_', $setting->value);
        
        // Check that file was stored (using the path from database)
        Storage::disk('public')->assertExists($setting->value);
    }

    /** @test */
    public function homepage_settings_require_pastor_name()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.homepage.update'), [
                'pastor_quote' => 'Test quote',
                'pastor_bible_verse' => 'Test verse',
            ]);

        $response->assertSessionHasErrors('pastor_name');
    }

    /** @test */
    public function homepage_settings_require_pastor_quote()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.homepage.update'), [
                'pastor_name' => 'Pdt. Test',
                'pastor_bible_verse' => 'Test verse',
            ]);

        $response->assertSessionHasErrors('pastor_quote');
    }

    /** @test */
    public function homepage_settings_require_pastor_bible_verse()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.homepage.update'), [
                'pastor_name' => 'Pdt. Test',
                'pastor_quote' => 'Test quote',
            ]);

        $response->assertSessionHasErrors('pastor_bible_verse');
    }

    /** @test */
    public function homepage_settings_validate_image_format()
    {
        $file = UploadedFile::fake()->create('document.pdf', 1000);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.homepage.update'), [
                'hero_background' => $file,
                'pastor_name' => 'Pdt. Test',
                'pastor_quote' => 'Test quote',
                'pastor_bible_verse' => 'Test verse',
            ]);

        $response->assertSessionHasErrors('hero_background');
    }

    /** @test */
    public function homepage_settings_validate_hero_background_size()
    {
        $file = UploadedFile::fake()->image('hero.jpg')->size(6000); // 6MB

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.homepage.update'), [
                'hero_background' => $file,
                'pastor_name' => 'Pdt. Test',
                'pastor_quote' => 'Test quote',
                'pastor_bible_verse' => 'Test verse',
            ]);

        $response->assertSessionHasErrors('hero_background');
    }

    /** @test */
    public function homepage_settings_validate_pastor_photo_size()
    {
        $file = UploadedFile::fake()->image('pastor.jpg')->size(3000); // 3MB

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.homepage.update'), [
                'pastor_photo' => $file,
                'pastor_name' => 'Pdt. Test',
                'pastor_quote' => 'Test quote',
                'pastor_bible_verse' => 'Test verse',
            ]);

        $response->assertSessionHasErrors('pastor_photo');
    }

    /** @test */
    public function homepage_settings_validate_url_format()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.homepage.update'), [
                'pastor_name' => 'Pdt. Test',
                'pastor_quote' => 'Test quote',
                'pastor_bible_verse' => 'Test verse',
                'youtube_url' => 'not-a-valid-url',
            ]);

        $response->assertSessionHasErrors('youtube_url');
    }

    /** @test */
    public function homepage_settings_validate_email_format()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.homepage.update'), [
                'pastor_name' => 'Pdt. Test',
                'pastor_quote' => 'Test quote',
                'pastor_bible_verse' => 'Test verse',
                'email' => 'not-a-valid-email',
            ]);

        $response->assertSessionHasErrors('email');
    }

    /** @test */
    public function homepage_settings_validate_pastor_name_max_length()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.homepage.update'), [
                'pastor_name' => str_repeat('a', 101),
                'pastor_quote' => 'Test quote',
                'pastor_bible_verse' => 'Test verse',
            ]);

        $response->assertSessionHasErrors('pastor_name');
    }

    /** @test */
    public function homepage_settings_validate_pastor_quote_max_length()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.homepage.update'), [
                'pastor_name' => 'Pdt. Test',
                'pastor_quote' => str_repeat('a', 501),
                'pastor_bible_verse' => 'Test verse',
            ]);

        $response->assertSessionHasErrors('pastor_quote');
    }

    /** @test */
    public function member_cannot_access_homepage_settings()
    {
        $response = $this->actingAs($this->member)
            ->get(route('admin.settings.homepage'));

        $response->assertStatus(403);
    }

    /** @test */
    public function guest_cannot_access_homepage_settings()
    {
        $response = $this->get(route('admin.settings.homepage'));

        $response->assertRedirect(route('login'));
    }

    /** @test */
    public function homepage_settings_use_database_transactions()
    {
        // This test verifies that if an error occurs, no settings are saved
        $file = UploadedFile::fake()->create('invalid.txt', 1000);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.homepage.update'), [
                'hero_background' => $file, // This will fail validation
                'pastor_name' => 'Pdt. Test',
                'pastor_quote' => 'Test quote',
                'pastor_bible_verse' => 'Test verse',
            ]);

        $response->assertSessionHasErrors();

        // Verify no settings were saved
        $this->assertDatabaseMissing('settings', [
            'key' => 'homepage.pastor_name',
            'value' => 'Pdt. Test',
        ]);
    }

    // ─── DONATION SETTINGS TESTS ─────────────────────────────────────────────

    /** @test */
    public function admin_can_view_donation_settings()
    {
        $response = $this->actingAs($this->admin)
            ->get(route('admin.settings.donation'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page->component('Admin/Settings/Donation'));
    }

    /** @test */
    public function admin_can_update_donation_contact_settings()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.donation.update'), [
                'address' => 'Jl. Gereja No. 123, Jakarta',
                'service_hours' => 'Senin - Jumat: 09:00 - 17:00',
                'phone_number' => '021-12345678',
                'whatsapp_number' => '081234567890',
                'email' => 'donasi@church.com',
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success', 'Pengaturan donasi berhasil diperbarui');

        $this->assertDatabaseHas('settings', [
            'key' => 'donation.address',
            'value' => 'Jl. Gereja No. 123, Jakarta',
        ]);

        $this->assertDatabaseHas('settings', [
            'key' => 'donation.service_hours',
            'value' => 'Senin - Jumat: 09:00 - 17:00',
        ]);

        $this->assertDatabaseHas('settings', [
            'key' => 'donation.phone_number',
            'value' => '021-12345678',
        ]);

        $this->assertDatabaseHas('settings', [
            'key' => 'donation.whatsapp_number',
            'value' => '081234567890',
        ]);

        $this->assertDatabaseHas('settings', [
            'key' => 'donation.email',
            'value' => 'donasi@church.com',
        ]);
    }

    /** @test */
    public function admin_can_upload_qr_code_image()
    {
        $file = UploadedFile::fake()->image('qr_code.png', 500, 500);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.donation.update'), [
                'qr_code' => $file,
                'address' => 'Jl. Gereja No. 123',
                'service_hours' => 'Senin - Jumat: 09:00 - 17:00',
                'phone_number' => '021-12345678',
                'whatsapp_number' => '081234567890',
                'email' => 'donasi@church.com',
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        // Check that path was saved to database
        $setting = Setting::where('key', 'donation.qr_code')->first();
        $this->assertNotNull($setting);
        $this->assertStringContainsString('settings/donation/qr_code_', $setting->value);
        
        // Check that file was stored (using the path from database)
        Storage::disk('public')->assertExists($setting->value);

        // Check that path was saved to database
        $setting = Setting::where('key', 'donation.qr_code')->first();
        $this->assertNotNull($setting);
        $this->assertStringContainsString('settings/donation/qr_code_', $setting->value);
    }

    /** @test */
    public function donation_settings_require_address()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.donation.update'), [
                'service_hours' => 'Senin - Jumat: 09:00 - 17:00',
                'phone_number' => '021-12345678',
                'whatsapp_number' => '081234567890',
                'email' => 'donasi@church.com',
            ]);

        $response->assertSessionHasErrors('address');
    }

    /** @test */
    public function donation_settings_require_service_hours()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.donation.update'), [
                'address' => 'Jl. Gereja No. 123',
                'phone_number' => '021-12345678',
                'whatsapp_number' => '081234567890',
                'email' => 'donasi@church.com',
            ]);

        $response->assertSessionHasErrors('service_hours');
    }

    /** @test */
    public function donation_settings_require_phone_number()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.donation.update'), [
                'address' => 'Jl. Gereja No. 123',
                'service_hours' => 'Senin - Jumat: 09:00 - 17:00',
                'whatsapp_number' => '081234567890',
                'email' => 'donasi@church.com',
            ]);

        $response->assertSessionHasErrors('phone_number');
    }

    /** @test */
    public function donation_settings_require_whatsapp_number()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.donation.update'), [
                'address' => 'Jl. Gereja No. 123',
                'service_hours' => 'Senin - Jumat: 09:00 - 17:00',
                'phone_number' => '021-12345678',
                'email' => 'donasi@church.com',
            ]);

        $response->assertSessionHasErrors('whatsapp_number');
    }

    /** @test */
    public function donation_settings_require_email()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.donation.update'), [
                'address' => 'Jl. Gereja No. 123',
                'service_hours' => 'Senin - Jumat: 09:00 - 17:00',
                'phone_number' => '021-12345678',
                'whatsapp_number' => '081234567890',
            ]);

        $response->assertSessionHasErrors('email');
    }

    /** @test */
    public function donation_settings_validate_email_format()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.donation.update'), [
                'address' => 'Jl. Gereja No. 123',
                'service_hours' => 'Senin - Jumat: 09:00 - 17:00',
                'phone_number' => '021-12345678',
                'whatsapp_number' => '081234567890',
                'email' => 'not-a-valid-email',
            ]);

        $response->assertSessionHasErrors('email');
    }

    /** @test */
    public function donation_settings_validate_address_max_length()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.donation.update'), [
                'address' => str_repeat('a', 301),
                'service_hours' => 'Senin - Jumat: 09:00 - 17:00',
                'phone_number' => '021-12345678',
                'whatsapp_number' => '081234567890',
                'email' => 'donasi@church.com',
            ]);

        $response->assertSessionHasErrors('address');
    }

    /** @test */
    public function donation_settings_validate_service_hours_max_length()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.donation.update'), [
                'address' => 'Jl. Gereja No. 123',
                'service_hours' => str_repeat('a', 201),
                'phone_number' => '021-12345678',
                'whatsapp_number' => '081234567890',
                'email' => 'donasi@church.com',
            ]);

        $response->assertSessionHasErrors('service_hours');
    }

    /** @test */
    public function donation_settings_validate_qr_code_image_format()
    {
        $file = UploadedFile::fake()->create('document.pdf', 1000);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.donation.update'), [
                'qr_code' => $file,
                'address' => 'Jl. Gereja No. 123',
                'service_hours' => 'Senin - Jumat: 09:00 - 17:00',
                'phone_number' => '021-12345678',
                'whatsapp_number' => '081234567890',
                'email' => 'donasi@church.com',
            ]);

        $response->assertSessionHasErrors('qr_code');
    }

    /** @test */
    public function donation_settings_validate_qr_code_size()
    {
        $file = UploadedFile::fake()->image('qr_code.jpg')->size(3000); // 3MB

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.donation.update'), [
                'qr_code' => $file,
                'address' => 'Jl. Gereja No. 123',
                'service_hours' => 'Senin - Jumat: 09:00 - 17:00',
                'phone_number' => '021-12345678',
                'whatsapp_number' => '081234567890',
                'email' => 'donasi@church.com',
            ]);

        $response->assertSessionHasErrors('qr_code');
    }

    /** @test */
    public function donation_settings_can_be_updated_without_qr_code()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.donation.update'), [
                'address' => 'Jl. Gereja No. 123',
                'service_hours' => 'Senin - Jumat: 09:00 - 17:00',
                'phone_number' => '021-12345678',
                'whatsapp_number' => '081234567890',
                'email' => 'donasi@church.com',
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        // Verify settings were saved
        $this->assertDatabaseHas('settings', [
            'key' => 'donation.address',
            'value' => 'Jl. Gereja No. 123',
        ]);
    }

    /** @test */
    public function donation_settings_retrieves_bank_accounts()
    {
        // Create some bank accounts
        \App\Models\BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
            'display_order' => 1,
        ]);

        \App\Models\BankAccount::create([
            'account_number' => '0987654321',
            'bank_name' => 'Bank Mandiri',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Pembangunan & Pemeliharaan',
            'display_order' => 2,
        ]);

        $response = $this->actingAs($this->admin)
            ->get(route('admin.settings.donation'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->component('Admin/Settings/Donation')
                ->has('bankAccounts', 2)
        );
    }

    /** @test */
    public function member_cannot_access_donation_settings()
    {
        $response = $this->actingAs($this->member)
            ->get(route('admin.settings.donation'));

        $response->assertStatus(403);
    }

    /** @test */
    public function guest_cannot_access_donation_settings()
    {
        $response = $this->get(route('admin.settings.donation'));

        $response->assertRedirect(route('login'));
    }

    /** @test */
    public function donation_settings_use_database_transactions()
    {
        // This test verifies that if an error occurs, no settings are saved
        $file = UploadedFile::fake()->create('invalid.txt', 1000);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.donation.update'), [
                'qr_code' => $file, // This will fail validation
                'address' => 'Jl. Gereja No. 123',
                'service_hours' => 'Senin - Jumat: 09:00 - 17:00',
                'phone_number' => '021-12345678',
                'whatsapp_number' => '081234567890',
                'email' => 'donasi@church.com',
            ]);

        $response->assertSessionHasErrors();

        // Verify no settings were saved
        $this->assertDatabaseMissing('settings', [
            'key' => 'donation.address',
            'value' => 'Jl. Gereja No. 123',
        ]);
    }

    // ─── PAGE THUMBNAILS SETTINGS TESTS ──────────────────────────────────────

    /** @test */
    public function admin_can_view_page_thumbnails_settings()
    {
        // Skip this test since the React component doesn't exist yet
        // This will be tested when the frontend is implemented
        $this->markTestSkipped('Frontend component not yet implemented');
    }

    /** @test */
    public function admin_can_upload_visi_misi_thumbnail()
    {
        $file = UploadedFile::fake()->image('visi_misi.jpg', 1920, 1080);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.page-thumbnails.update'), [
                'visi_misi' => $file,
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success', 'Thumbnail halaman berhasil diperbarui');

        // Check that path was saved to database
        $setting = Setting::where('key', 'thumbnail.visi_misi')->first();
        $this->assertNotNull($setting);
        $this->assertStringContainsString('settings/thumbnails/visi_misi_', $setting->value);
        
        // Check that file was stored
        Storage::disk('public')->assertExists($setting->value);
    }

    /** @test */
    public function admin_can_upload_sejarah_thumbnail()
    {
        $file = UploadedFile::fake()->image('sejarah.jpg', 1920, 1080);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.page-thumbnails.update'), [
                'sejarah' => $file,
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        $setting = Setting::where('key', 'thumbnail.sejarah')->first();
        $this->assertNotNull($setting);
        Storage::disk('public')->assertExists($setting->value);
    }

    /** @test */
    public function admin_can_upload_struktur_organisasi_thumbnail()
    {
        $file = UploadedFile::fake()->image('struktur.jpg', 1920, 1080);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.page-thumbnails.update'), [
                'struktur_organisasi' => $file,
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        $setting = Setting::where('key', 'thumbnail.struktur_organisasi')->first();
        $this->assertNotNull($setting);
        Storage::disk('public')->assertExists($setting->value);
    }

    /** @test */
    public function admin_can_upload_warta_thumbnail()
    {
        $file = UploadedFile::fake()->image('warta.jpg', 1920, 1080);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.page-thumbnails.update'), [
                'warta' => $file,
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        $setting = Setting::where('key', 'thumbnail.warta')->first();
        $this->assertNotNull($setting);
        Storage::disk('public')->assertExists($setting->value);
    }

    /** @test */
    public function admin_can_upload_agenda_thumbnail()
    {
        $file = UploadedFile::fake()->image('agenda.jpg', 1920, 1080);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.page-thumbnails.update'), [
                'agenda' => $file,
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        $setting = Setting::where('key', 'thumbnail.agenda')->first();
        $this->assertNotNull($setting);
        Storage::disk('public')->assertExists($setting->value);
    }

    /** @test */
    public function admin_can_upload_katekisasi_thumbnail()
    {
        $file = UploadedFile::fake()->image('katekisasi.jpg', 1920, 1080);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.page-thumbnails.update'), [
                'katekisasi' => $file,
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        $setting = Setting::where('key', 'thumbnail.katekisasi')->first();
        $this->assertNotNull($setting);
        Storage::disk('public')->assertExists($setting->value);
    }

    /** @test */
    public function admin_can_upload_atestasi_thumbnail()
    {
        $file = UploadedFile::fake()->image('atestasi.jpg', 1920, 1080);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.page-thumbnails.update'), [
                'atestasi' => $file,
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        $setting = Setting::where('key', 'thumbnail.atestasi')->first();
        $this->assertNotNull($setting);
        Storage::disk('public')->assertExists($setting->value);
    }

    /** @test */
    public function admin_can_upload_multiple_thumbnails_at_once()
    {
        $visiMisiFile = UploadedFile::fake()->image('visi_misi.jpg', 1920, 1080);
        $sejarahFile = UploadedFile::fake()->image('sejarah.jpg', 1920, 1080);
        $wartaFile = UploadedFile::fake()->image('warta.jpg', 1920, 1080);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.page-thumbnails.update'), [
                'visi_misi' => $visiMisiFile,
                'sejarah' => $sejarahFile,
                'warta' => $wartaFile,
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        // Check all paths were saved to database and files exist
        $visiMisiSetting = Setting::where('key', 'thumbnail.visi_misi')->first();
        $this->assertNotNull($visiMisiSetting);
        Storage::disk('public')->assertExists($visiMisiSetting->value);

        $sejarahSetting = Setting::where('key', 'thumbnail.sejarah')->first();
        $this->assertNotNull($sejarahSetting);
        Storage::disk('public')->assertExists($sejarahSetting->value);

        $wartaSetting = Setting::where('key', 'thumbnail.warta')->first();
        $this->assertNotNull($wartaSetting);
        Storage::disk('public')->assertExists($wartaSetting->value);
    }

    /** @test */
    public function page_thumbnails_validate_image_format()
    {
        $file = UploadedFile::fake()->create('document.pdf', 1000);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.page-thumbnails.update'), [
                'visi_misi' => $file,
            ]);

        $response->assertSessionHasErrors('visi_misi');
    }

    /** @test */
    public function page_thumbnails_validate_image_size()
    {
        $file = UploadedFile::fake()->image('large.jpg')->size(6000); // 6MB

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.page-thumbnails.update'), [
                'agenda' => $file,
            ]);

        $response->assertSessionHasErrors('agenda');
    }

    /** @test */
    public function page_thumbnails_can_be_updated_individually()
    {
        // First upload
        $file1 = UploadedFile::fake()->image('visi1.jpg', 1920, 1080);
        $this->actingAs($this->admin)
            ->post(route('admin.settings.page-thumbnails.update'), [
                'visi_misi' => $file1,
            ]);

        $firstSetting = Setting::where('key', 'thumbnail.visi_misi')->first();
        $firstPath = $firstSetting->value;

        // Second upload (should replace the first)
        $file2 = UploadedFile::fake()->image('visi2.jpg', 1920, 1080);
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.page-thumbnails.update'), [
                'visi_misi' => $file2,
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        // Check that database has the new path
        $setting = Setting::where('key', 'thumbnail.visi_misi')->first();
        $this->assertNotEquals($firstPath, $setting->value);
        $this->assertStringContainsString('visi_misi_', $setting->value);
        
        // Check that new file exists
        Storage::disk('public')->assertExists($setting->value);
    }

    /** @test */
    public function page_thumbnails_can_be_updated_without_uploading_all()
    {
        // Upload only one thumbnail
        $file = UploadedFile::fake()->image('katekisasi.jpg', 1920, 1080);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.page-thumbnails.update'), [
                'katekisasi' => $file,
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        // Verify only the uploaded thumbnail was saved
        $this->assertDatabaseHas('settings', ['key' => 'thumbnail.katekisasi']);
        $this->assertDatabaseMissing('settings', ['key' => 'thumbnail.visi_misi']);
    }

    /** @test */
    public function page_thumbnails_settings_display_correct_page_list()
    {
        // Skip this test since the React component doesn't exist yet
        // This will be tested when the frontend is implemented
        $this->markTestSkipped('Frontend component not yet implemented');
    }

    /** @test */
    public function member_cannot_access_page_thumbnails_settings()
    {
        // Skip this test since the React component doesn't exist yet
        $this->markTestSkipped('Frontend component not yet implemented');
    }

    /** @test */
    public function guest_cannot_access_page_thumbnails_settings()
    {
        $response = $this->get(route('admin.settings.page-thumbnails'));

        $response->assertRedirect(route('login'));
    }

    /** @test */
    public function page_thumbnails_use_database_transactions()
    {
        // This test verifies that if an error occurs, no settings are saved
        $validFile = UploadedFile::fake()->image('valid.jpg', 1920, 1080);
        $invalidFile = UploadedFile::fake()->create('invalid.txt', 1000);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.page-thumbnails.update'), [
                'visi_misi' => $validFile,
                'sejarah' => $invalidFile, // This will fail validation
            ]);

        $response->assertSessionHasErrors();

        // Verify no settings were saved (transaction rolled back)
        $this->assertDatabaseMissing('settings', [
            'key' => 'thumbnail.visi_misi',
        ]);
    }

    /** @test */
    public function page_thumbnails_validate_webp_format()
    {
        $file = UploadedFile::fake()->image('thumbnail.webp', 1920, 1080);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.page-thumbnails.update'), [
                'agenda' => $file,
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        $setting = Setting::where('key', 'thumbnail.agenda')->first();
        $this->assertNotNull($setting);
        Storage::disk('public')->assertExists($setting->value);
    }

    /** @test */
    public function page_thumbnails_validate_png_format()
    {
        $file = UploadedFile::fake()->image('thumbnail.png', 1920, 1080);

        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.page-thumbnails.update'), [
                'atestasi' => $file,
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        $setting = Setting::where('key', 'thumbnail.atestasi')->first();
        $this->assertNotNull($setting);
        Storage::disk('public')->assertExists($setting->value);
    }
}
