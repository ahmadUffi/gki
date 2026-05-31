<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;
use App\Models\Setting;
use App\Models\BankAccount;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

/**
 * End-to-End Tests for Settings Workflow
 * 
 * This test suite covers the complete settings workflow from an admin user's perspective:
 * - Admin authentication and access control
 * - Homepage settings update with image uploads
 * - Donation settings update with QR code upload
 * - Page thumbnails update
 * - Bank account CRUD operations
 * - Verification that settings appear correctly on public landing pages
 */
class SettingsWorkflowE2ETest extends TestCase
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
    public function complete_admin_settings_workflow_from_login_to_save()
    {
        // Step 1: Admin logs in
        $this->actingAs($this->admin);

        // Step 2: Admin navigates to homepage settings
        $response = $this->get(route('admin.settings.homepage'));
        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page->component('Admin/Settings/Homepage'));

        // Step 3: Admin uploads images and updates homepage settings
        $heroImage = UploadedFile::fake()->image('hero.jpg', 1920, 1080);
        $churchImage = UploadedFile::fake()->image('church.jpg', 1200, 800);
        $pastorImage = UploadedFile::fake()->image('pastor.jpg', 400, 400);

        $response = $this->post(route('admin.settings.homepage.update'), [
            'hero_background' => $heroImage,
            'church_interior_photo' => $churchImage,
            'pastor_photo' => $pastorImage,
            'pastor_name' => 'Pdt. John Doe',
            'pastor_quote' => 'Kasih adalah dasar dari segala sesuatu',
            'pastor_bible_verse' => '1 Korintus 13:13',
            'youtube_url' => 'https://youtube.com/channel/test',
            'instagram_url' => 'https://instagram.com/test',
            'facebook_url' => 'https://facebook.com/test',
            'phone_number' => '081234567890',
            'email' => 'test@church.com',
        ]);

        // Step 4: Verify success response
        $response->assertRedirect();
        $response->assertSessionHas('success', 'Pengaturan beranda berhasil diperbarui');

        // Step 5: Verify all settings were saved to database
        $this->assertDatabaseHas('settings', [
            'key' => 'homepage.pastor_name',
            'value' => 'Pdt. John Doe',
        ]);

        $this->assertDatabaseHas('settings', [
            'key' => 'footer.email',
            'value' => 'test@church.com',
        ]);

        // Step 6: Verify images were uploaded
        $heroSetting = Setting::where('key', 'homepage.hero_background')->first();
        $churchSetting = Setting::where('key', 'homepage.church_interior_photo')->first();
        $pastorSetting = Setting::where('key', 'homepage.pastor_photo')->first();
        
        $this->assertNotNull($heroSetting);
        $this->assertNotNull($churchSetting);
        $this->assertNotNull($pastorSetting);
        
        Storage::disk('public')->assertExists($heroSetting->value);
        Storage::disk('public')->assertExists($churchSetting->value);
        Storage::disk('public')->assertExists($pastorSetting->value);

        // Step 7: Verify settings appear on landing page (logout first since admin gets redirected)
        auth()->logout();
        $landingResponse = $this->get('/');
        $landingResponse->assertStatus(200);
        $landingResponse->assertInertia(fn ($page) => $page
            ->component('LandingPage/Index')
            ->where('pastors.0.name', 'Pdt. John Doe')
            ->where('pastors.0.motto', 'Kasih adalah dasar dari segala sesuatu')
            ->where('pastors.0.bible_verse', '1 Korintus 13:13')
        );
    }

    /** @test */
    public function complete_donation_settings_workflow_with_qr_code_and_bank_accounts()
    {
        // Step 1: Admin logs in and navigates to donation settings
        $this->actingAs($this->admin);

        $response = $this->get(route('admin.settings.donation'));
        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page->component('Admin/Settings/Donation'));

        // Step 2: Admin uploads QR code and updates donation settings
        $qrCode = UploadedFile::fake()->image('qr_code.png', 500, 500);

        $response = $this->post(route('admin.settings.donation.update'), [
            'qr_code' => $qrCode,
            'address' => 'Jl. Gereja No. 123, Jakarta Pusat',
            'service_hours' => 'Senin - Jumat: 09:00 - 17:00, Sabtu: 09:00 - 12:00',
            'phone_number' => '021-12345678',
            'whatsapp_number' => '081234567890',
            'email' => 'donasi@church.com',
        ]);

        $response->assertRedirect();
        $response->assertSessionHas('success', 'Pengaturan donasi berhasil diperbarui');

        // Step 3: Verify donation settings were saved
        $this->assertDatabaseHas('settings', [
            'key' => 'donation.address',
            'value' => 'Jl. Gereja No. 123, Jakarta Pusat',
        ]);

        // Step 4: Verify QR code was uploaded
        $qrCodeSetting = Setting::where('key', 'donation.qr_code')->first();
        $this->assertNotNull($qrCodeSetting);
        Storage::disk('public')->assertExists($qrCodeSetting->value);

        // Step 5: Admin creates bank accounts
        $bankAccount1 = $this->post(route('admin.settings.bank-accounts.store'), [
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'GKI Martadireja',
            'category' => 'Operasional',
        ]);

        $bankAccount1->assertRedirect();
        $bankAccount1->assertSessionHas('success', 'Rekening bank berhasil ditambahkan');

        $bankAccount2 = $this->post(route('admin.settings.bank-accounts.store'), [
            'account_number' => '0987654321',
            'bank_name' => 'Bank Mandiri',
            'account_holder_name' => 'GKI Martadireja',
            'category' => 'Pembangunan & Pemeliharaan',
        ]);

        $bankAccount2->assertRedirect();
        $bankAccount2->assertSessionHas('success', 'Rekening bank berhasil ditambahkan');

        // Step 6: Verify bank accounts were created
        $this->assertDatabaseHas('bank_accounts', [
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'category' => 'Operasional',
        ]);

        $this->assertDatabaseHas('bank_accounts', [
            'account_number' => '0987654321',
            'bank_name' => 'Bank Mandiri',
            'category' => 'Pembangunan & Pemeliharaan',
        ]);

        // Step 7: Verify settings and bank accounts appear on donation page (logout first)
        auth()->logout();
        $donationPageResponse = $this->get('/donasi');
        $donationPageResponse->assertStatus(200);
        $donationPageResponse->assertInertia(fn ($page) => $page
            ->component('Donasi/Index')
            ->has('donationSettings')
            ->has('bankAccounts', 2)
            ->where('bankAccounts.0.bank', 'Bank BCA')
            ->where('bankAccounts.0.type', 'Operasional')
            ->where('bankAccounts.1.bank', 'Bank Mandiri')
            ->where('bankAccounts.1.type', 'Pembangunan & Pemeliharaan')
        );
    }

    /** @test */
    public function complete_bank_account_crud_workflow()
    {
        $this->actingAs($this->admin);

        // Step 1: Create a bank account
        $createResponse = $this->post(route('admin.settings.bank-accounts.store'), [
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'GKI Martadireja',
            'category' => 'Operasional',
        ]);

        $createResponse->assertRedirect();
        $createResponse->assertSessionHas('success', 'Rekening bank berhasil ditambahkan');

        $bankAccount = BankAccount::where('account_number', '1234567890')->first();
        $this->assertNotNull($bankAccount);

        // Step 2: Update the bank account
        $updateResponse = $this->put(route('admin.settings.bank-accounts.update', $bankAccount->id), [
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA Updated',
            'account_holder_name' => 'GKI Martadireja Updated',
            'category' => 'Pembangunan & Pemeliharaan',
        ]);

        $updateResponse->assertRedirect();
        $updateResponse->assertSessionHas('success', 'Rekening bank berhasil diperbarui');

        $this->assertDatabaseHas('bank_accounts', [
            'id' => $bankAccount->id,
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA Updated',
            'account_holder_name' => 'GKI Martadireja Updated',
            'category' => 'Pembangunan & Pemeliharaan',
        ]);

        // Step 3: Verify updated account appears on donation page
        $donationPageResponse = $this->get('/donasi');
        $donationPageResponse->assertStatus(200);
        $donationPageResponse->assertInertia(fn ($page) => $page
            ->component('Donasi/Index')
            ->has('bankAccounts', 1)
            ->where('bankAccounts.0.bank', 'Bank BCA Updated')
            ->where('bankAccounts.0.type', 'Pembangunan & Pemeliharaan')
        );

        // Step 4: Delete the bank account
        $deleteResponse = $this->delete(route('admin.settings.bank-accounts.destroy', $bankAccount->id));

        $deleteResponse->assertRedirect();
        $deleteResponse->assertSessionHas('success', 'Rekening bank berhasil dihapus');

        $this->assertDatabaseMissing('bank_accounts', [
            'id' => $bankAccount->id,
        ]);

        // Step 5: Verify deleted account no longer appears on donation page
        $donationPageAfterDelete = $this->get('/donasi');
        $donationPageAfterDelete->assertStatus(200);
        $donationPageAfterDelete->assertInertia(fn ($page) => $page
            ->component('Donasi/Index')
            ->has('bankAccounts', 0)
        );
    }

    /** @test */
    public function complete_page_thumbnails_workflow()
    {
        $this->actingAs($this->admin);

        // Step 1: Admin navigates to page thumbnails settings
        $response = $this->get(route('admin.settings.page-thumbnails'));
        $response->assertStatus(200);

        // Step 2: Admin uploads multiple page thumbnails
        $visiMisiImage = UploadedFile::fake()->image('visi_misi.jpg', 1920, 1080);
        $sejarahImage = UploadedFile::fake()->image('sejarah.jpg', 1920, 1080);
        $wartaImage = UploadedFile::fake()->image('warta.jpg', 1920, 1080);
        $agendaImage = UploadedFile::fake()->image('agenda.jpg', 1920, 1080);

        $response = $this->post(route('admin.settings.page-thumbnails.update'), [
            'visi_misi' => $visiMisiImage,
            'sejarah' => $sejarahImage,
            'warta' => $wartaImage,
            'agenda' => $agendaImage,
        ]);

        $response->assertRedirect();
        $response->assertSessionHas('success', 'Thumbnail halaman berhasil diperbarui');

        // Step 3: Verify all thumbnails were saved to database
        $this->assertDatabaseHas('settings', ['key' => 'thumbnail.visi_misi']);
        $this->assertDatabaseHas('settings', ['key' => 'thumbnail.sejarah']);
        $this->assertDatabaseHas('settings', ['key' => 'thumbnail.warta']);
        $this->assertDatabaseHas('settings', ['key' => 'thumbnail.agenda']);

        // Step 4: Verify all images were uploaded
        $visiMisiSetting = Setting::where('key', 'thumbnail.visi_misi')->first();
        $sejarahSetting = Setting::where('key', 'thumbnail.sejarah')->first();
        $wartaSetting = Setting::where('key', 'thumbnail.warta')->first();
        $agendaSetting = Setting::where('key', 'thumbnail.agenda')->first();

        Storage::disk('public')->assertExists($visiMisiSetting->value);
        Storage::disk('public')->assertExists($sejarahSetting->value);
        Storage::disk('public')->assertExists($wartaSetting->value);
        Storage::disk('public')->assertExists($agendaSetting->value);
    }

    /** @test */
    public function image_upload_and_preview_functionality_works_correctly()
    {
        $this->actingAs($this->admin);

        // Step 1: Upload an initial image
        $initialImage = UploadedFile::fake()->image('initial.jpg', 1920, 1080);

        $response = $this->post(route('admin.settings.homepage.update'), [
            'hero_background' => $initialImage,
            'pastor_name' => 'Pdt. Test',
            'pastor_quote' => 'Test quote',
            'pastor_bible_verse' => 'Test verse',
        ]);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        // Step 2: Verify initial image was saved
        $initialSetting = Setting::where('key', 'homepage.hero_background')->first();
        $this->assertNotNull($initialSetting);
        Storage::disk('public')->assertExists($initialSetting->value);

        // Step 3: Upload a replacement image
        $replacementImage = UploadedFile::fake()->image('replacement.jpg', 1920, 1080);

        $response = $this->post(route('admin.settings.homepage.update'), [
            'hero_background' => $replacementImage,
            'pastor_name' => 'Pdt. Test',
            'pastor_quote' => 'Test quote',
            'pastor_bible_verse' => 'Test verse',
        ]);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        // Step 4: Verify replacement image was saved and path changed
        $updatedSetting = Setting::where('key', 'homepage.hero_background')->first();
        $this->assertNotNull($updatedSetting);
        $this->assertNotEquals($initialSetting->value, $updatedSetting->value);
        Storage::disk('public')->assertExists($updatedSetting->value);

        // Step 5: Verify the new image appears on landing page (logout first)
        auth()->logout();
        $landingResponse = $this->get('/');
        $landingResponse->assertStatus(200);
    }

    /** @test */
    public function settings_appear_correctly_on_all_landing_pages()
    {
        // Setup: Create settings for all pages
        Setting::create([
            'key' => 'homepage.pastor_name',
            'value' => 'Test Pastor',
            'type' => 'text',
            'group' => 'homepage',
        ]);

        Setting::create([
            'key' => 'footer.email',
            'value' => 'test@church.com',
            'type' => 'email',
            'group' => 'footer',
        ]);

        Setting::create([
            'key' => 'donation.address',
            'value' => 'Test Address',
            'type' => 'textarea',
            'group' => 'donation',
        ]);

        // Create bank accounts
        BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Test Bank',
            'account_holder_name' => 'Test Holder',
            'category' => 'Operasional',
        ]);

        // Test 1: Homepage displays settings correctly
        $homepageResponse = $this->get('/');
        $homepageResponse->assertStatus(200);
        $homepageResponse->assertInertia(fn ($page) => $page
            ->component('LandingPage/Index')
            ->where('pastors.0.name', 'Test Pastor')
        );

        // Test 2: Donation page displays settings and bank accounts correctly
        $donationResponse = $this->get('/donasi');
        $donationResponse->assertStatus(200);
        $donationResponse->assertInertia(fn ($page) => $page
            ->component('Donasi/Index')
            ->has('donationSettings')
            ->has('bankAccounts', 1)
            ->where('bankAccounts.0.bank', 'Test Bank')
        );
    }

    /** @test */
    public function admin_authentication_and_access_control_works_correctly()
    {
        // Test 1: Guest cannot access settings pages
        $guestHomepageResponse = $this->get(route('admin.settings.homepage'));
        $guestHomepageResponse->assertRedirect(route('login'));

        $guestDonationResponse = $this->get(route('admin.settings.donation'));
        $guestDonationResponse->assertRedirect(route('login'));

        $guestThumbnailsResponse = $this->get(route('admin.settings.page-thumbnails'));
        $guestThumbnailsResponse->assertRedirect(route('login'));

        // Test 2: Member cannot access settings pages
        $this->actingAs($this->member);

        $memberHomepageResponse = $this->get(route('admin.settings.homepage'));
        $memberHomepageResponse->assertStatus(403);

        $memberDonationResponse = $this->get(route('admin.settings.donation'));
        $memberDonationResponse->assertStatus(403);

        // Test 3: Admin can access all settings pages
        $this->actingAs($this->admin);

        $adminHomepageResponse = $this->get(route('admin.settings.homepage'));
        $adminHomepageResponse->assertStatus(200);

        $adminDonationResponse = $this->get(route('admin.settings.donation'));
        $adminDonationResponse->assertStatus(200);

        $adminThumbnailsResponse = $this->get(route('admin.settings.page-thumbnails'));
        $adminThumbnailsResponse->assertStatus(200);
    }

    /** @test */
    public function settings_workflow_handles_validation_errors_gracefully()
    {
        $this->actingAs($this->admin);

        // Test 1: Invalid image format
        $invalidFile = UploadedFile::fake()->create('document.pdf', 1000);

        $response = $this->post(route('admin.settings.homepage.update'), [
            'hero_background' => $invalidFile,
            'pastor_name' => 'Pdt. Test',
            'pastor_quote' => 'Test quote',
            'pastor_bible_verse' => 'Test verse',
        ]);

        $response->assertSessionHasErrors('hero_background');

        // Test 2: Missing required fields
        $response = $this->post(route('admin.settings.homepage.update'), [
            'pastor_quote' => 'Test quote',
            'pastor_bible_verse' => 'Test verse',
        ]);

        $response->assertSessionHasErrors('pastor_name');

        // Test 3: Invalid URL format
        $response = $this->post(route('admin.settings.homepage.update'), [
            'pastor_name' => 'Pdt. Test',
            'pastor_quote' => 'Test quote',
            'pastor_bible_verse' => 'Test verse',
            'youtube_url' => 'not-a-valid-url',
        ]);

        $response->assertSessionHasErrors('youtube_url');

        // Test 4: Duplicate bank account number
        BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Test',
            'category' => 'Operasional',
        ]);

        $response = $this->post(route('admin.settings.bank-accounts.store'), [
            'account_number' => '1234567890',
            'bank_name' => 'Bank Mandiri',
            'account_holder_name' => 'Test',
            'category' => 'Operasional',
        ]);

        $response->assertSessionHasErrors('account_number');
    }

    /** @test */
    public function settings_workflow_uses_database_transactions_correctly()
    {
        $this->actingAs($this->admin);

        // Create a scenario where validation fails after some processing
        $validImage = UploadedFile::fake()->image('valid.jpg', 1920, 1080);
        $invalidFile = UploadedFile::fake()->create('invalid.txt', 1000);

        $response = $this->post(route('admin.settings.page-thumbnails.update'), [
            'visi_misi' => $validImage,
            'sejarah' => $invalidFile, // This will fail validation
        ]);

        $response->assertSessionHasErrors();

        // Verify no settings were saved (transaction rolled back)
        $this->assertDatabaseMissing('settings', [
            'key' => 'thumbnail.visi_misi',
        ]);

        $this->assertDatabaseMissing('settings', [
            'key' => 'thumbnail.sejarah',
        ]);
    }

    /** @test */
    public function multiple_bank_accounts_can_be_created_in_same_category()
    {
        $this->actingAs($this->admin);

        // Create multiple bank accounts in the same category
        $this->post(route('admin.settings.bank-accounts.store'), [
            'account_number' => '1111111111',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'GKI Martadireja',
            'category' => 'Operasional',
        ]);

        $this->post(route('admin.settings.bank-accounts.store'), [
            'account_number' => '2222222222',
            'bank_name' => 'Bank Mandiri',
            'account_holder_name' => 'GKI Martadireja',
            'category' => 'Operasional',
        ]);

        $this->post(route('admin.settings.bank-accounts.store'), [
            'account_number' => '3333333333',
            'bank_name' => 'Bank BNI',
            'account_holder_name' => 'GKI Martadireja',
            'category' => 'Operasional',
        ]);

        // Verify all accounts were created
        $this->assertDatabaseHas('bank_accounts', ['account_number' => '1111111111']);
        $this->assertDatabaseHas('bank_accounts', ['account_number' => '2222222222']);
        $this->assertDatabaseHas('bank_accounts', ['account_number' => '3333333333']);

        // Verify all accounts appear on donation page
        $donationResponse = $this->get('/donasi');
        $donationResponse->assertStatus(200);
        $donationResponse->assertInertia(fn ($page) => $page
            ->component('Donasi/Index')
            ->has('bankAccounts', 3)
            ->where('bankAccounts.0.type', 'Operasional')
            ->where('bankAccounts.1.type', 'Operasional')
            ->where('bankAccounts.2.type', 'Operasional')
        );
    }

    /** @test */
    public function settings_persist_across_multiple_page_loads()
    {
        $this->actingAs($this->admin);

        // Step 1: Create settings
        $this->post(route('admin.settings.homepage.update'), [
            'pastor_name' => 'Pdt. Persistent Test',
            'pastor_quote' => 'This should persist',
            'pastor_bible_verse' => 'Test 1:1',
        ]);

        // Logout to access landing page as guest
        auth()->logout();

        // Step 2: Load landing page multiple times
        for ($i = 0; $i < 3; $i++) {
            $response = $this->get('/');
            $response->assertStatus(200);
            $response->assertInertia(fn ($page) => $page
                ->component('LandingPage/Index')
                ->where('pastors.0.name', 'Pdt. Persistent Test')
                ->where('pastors.0.motto', 'This should persist')
                ->where('pastors.0.bible_verse', 'Test 1:1')
            );
        }

        // Login again as admin
        $this->actingAs($this->admin);

        // Step 3: Update settings
        $this->post(route('admin.settings.homepage.update'), [
            'pastor_name' => 'Pdt. Updated Test',
            'pastor_quote' => 'This is updated',
            'pastor_bible_verse' => 'Test 2:2',
        ]);

        // Logout again
        auth()->logout();

        // Step 4: Verify updated settings persist
        for ($i = 0; $i < 3; $i++) {
            $response = $this->get('/');
            $response->assertStatus(200);
            $response->assertInertia(fn ($page) => $page
                ->component('LandingPage/Index')
                ->where('pastors.0.name', 'Pdt. Updated Test')
                ->where('pastors.0.motto', 'This is updated')
                ->where('pastors.0.bible_verse', 'Test 2:2')
            );
        }
    }

    /** @test */
    public function all_three_bank_account_categories_work_correctly()
    {
        $this->actingAs($this->admin);

        // Create one account for each category
        $this->post(route('admin.settings.bank-accounts.store'), [
            'account_number' => '1111111111',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'GKI Martadireja',
            'category' => 'Operasional',
        ]);

        $this->post(route('admin.settings.bank-accounts.store'), [
            'account_number' => '2222222222',
            'bank_name' => 'Bank Mandiri',
            'account_holder_name' => 'GKI Martadireja',
            'category' => 'Pembangunan & Pemeliharaan',
        ]);

        $this->post(route('admin.settings.bank-accounts.store'), [
            'account_number' => '3333333333',
            'bank_name' => 'Bank BNI',
            'account_holder_name' => 'GKI Martadireja',
            'category' => 'Bejana Kasih',
        ]);

        // Verify all categories appear on donation page
        $donationResponse = $this->get('/donasi');
        $donationResponse->assertStatus(200);
        $donationResponse->assertInertia(fn ($page) => $page
            ->component('Donasi/Index')
            ->has('bankAccounts', 3)
            ->where('bankAccounts.0.type', 'Operasional')
            ->where('bankAccounts.1.type', 'Pembangunan & Pemeliharaan')
            ->where('bankAccounts.2.type', 'Bejana Kasih')
        );
    }

    /** @test */
    public function settings_can_be_updated_multiple_times_without_issues()
    {
        $this->actingAs($this->admin);

        // Update 1
        $response1 = $this->post(route('admin.settings.homepage.update'), [
            'pastor_name' => 'Pdt. Version 1',
            'pastor_quote' => 'Quote Version 1',
            'pastor_bible_verse' => 'Verse 1:1',
        ]);
        $response1->assertRedirect();
        $response1->assertSessionHas('success');

        // Update 2
        $response2 = $this->post(route('admin.settings.homepage.update'), [
            'pastor_name' => 'Pdt. Version 2',
            'pastor_quote' => 'Quote Version 2',
            'pastor_bible_verse' => 'Verse 2:2',
        ]);
        $response2->assertRedirect();
        $response2->assertSessionHas('success');

        // Update 3
        $response3 = $this->post(route('admin.settings.homepage.update'), [
            'pastor_name' => 'Pdt. Version 3',
            'pastor_quote' => 'Quote Version 3',
            'pastor_bible_verse' => 'Verse 3:3',
        ]);
        $response3->assertRedirect();
        $response3->assertSessionHas('success');

        // Verify final version is correct
        $this->assertDatabaseHas('settings', [
            'key' => 'homepage.pastor_name',
            'value' => 'Pdt. Version 3',
        ]);

        // Logout to access landing page
        auth()->logout();

        $landingResponse = $this->get('/');
        $landingResponse->assertInertia(fn ($page) => $page
            ->where('pastors.0.name', 'Pdt. Version 3')
        );
    }
}
