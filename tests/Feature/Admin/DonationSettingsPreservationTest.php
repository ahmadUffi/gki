<?php

namespace Tests\Feature\Admin;

use App\Models\User;
use App\Models\Setting;
use App\Models\BankAccount;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

/**
 * Preservation Property Tests for Donation Settings
 * 
 * **Validates: Requirements 3.1, 3.2, 3.3, 3.4, 3.5, 3.6**
 * 
 * These tests capture the existing successful behavior of the donation settings form
 * to ensure our bugfix doesn't break anything that currently works. The tests cover
 * successful form submissions with valid data, proper validation success, successful
 * file uploads, and normal database operations.
 * 
 * IMPORTANT: These tests are run on UNFIXED code to observe baseline behavior.
 * They should PASS on the current implementation to establish what needs to be preserved.
 */
class DonationSettingsPreservationTest extends TestCase
{
    use RefreshDatabase;

    protected $admin;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('public');

        $this->admin = User::factory()->create([
            'role' => 'admin',
            'status' => 'approved',
        ]);
    }

    /**
     * Property 2: Preservation - Successful Form Submission Behavior
     * 
     * **Validates: Requirements 3.1, 3.2, 3.3, 3.4, 3.5, 3.6**
     * 
     * For any form submission where the bug condition does NOT hold (valid data with no errors),
     * the system SHALL produce exactly the same successful behavior as the original system,
     * preserving all existing functionality for error-free submissions.
     * 
     * This property-based test generates many valid form data combinations to ensure
     * successful submissions continue to work across all input variations.
     */
    public function test_successful_donation_settings_submissions_are_preserved()
    {
        // Generate multiple test cases to verify preservation across input variations
        $testCases = $this->generateValidFormDataCombinations();
        
        foreach ($testCases as $index => $formData) {
            // Reset database state for each test case
            Setting::where('key', 'LIKE', 'donation.%')->delete();
            
            // Submit valid form data
            $response = $this->actingAs($this->admin)
                ->post(route('admin.settings.donation.update'), $formData);

            // Assert successful response (Requirement 3.1)
            $response->assertRedirect();
            $response->assertSessionHas('success', 'Pengaturan donasi berhasil diperbarui');
            $response->assertSessionMissing('error');
            $response->assertSessionHasNoErrors();

            // Assert all contact information is saved correctly (Requirement 3.1, 3.5)
            $this->assertDatabaseHas('settings', [
                'key' => 'donation.address',
                'value' => $formData['address'],
            ]);

            $this->assertDatabaseHas('settings', [
                'key' => 'donation.service_hours',
                'value' => $formData['service_hours'],
            ]);

            $this->assertDatabaseHas('settings', [
                'key' => 'donation.phone_number',
                'value' => $formData['phone_number'],
            ]);

            $this->assertDatabaseHas('settings', [
                'key' => 'donation.whatsapp_number',
                'value' => $formData['whatsapp_number'],
            ]);

            $this->assertDatabaseHas('settings', [
                'key' => 'donation.email',
                'value' => $formData['email'],
            ]);

            // If QR code was uploaded, verify it's handled correctly (Requirement 3.3)
            if (isset($formData['qr_code']) && $formData['qr_code'] instanceof UploadedFile) {
                $qrSetting = Setting::where('key', 'donation.qr_code')->first();
                $this->assertNotNull($qrSetting);
                $this->assertStringContainsString('settings/donation/qr_code_', $qrSetting->value);
                Storage::disk('public')->assertExists($qrSetting->value);
            }
        }
    }

    /**
     * Property 2.1: Form Validation Success Preservation
     * 
     * **Validates: Requirements 3.2**
     * 
     * Form validation for required fields and data formats must remain unchanged.
     * This test verifies that valid data passes validation consistently.
     */
    public function test_form_validation_success_is_preserved()
    {
        $validationTestCases = $this->generateValidationSuccessCases();
        
        foreach ($validationTestCases as $index => $testCase) {
            Setting::where('key', 'LIKE', 'donation.%')->delete();
            
            $response = $this->actingAs($this->admin)
                ->post(route('admin.settings.donation.update'), $testCase['data']);

            // Validation should pass for all valid cases (Requirement 3.2)
            $response->assertSessionHasNoErrors();
            $response->assertSessionHas('success');
            
            // Verify data is saved (validation passed)
            $this->assertDatabaseHas('settings', [
                'key' => 'donation.address',
                'value' => $testCase['data']['address'],
            ]);
        }
    }

    /**
     * Property 2.2: QR Code Upload Success Preservation
     * 
     * **Validates: Requirements 3.3**
     * 
     * QR code image upload functionality must continue to work when no errors occur.
     */
    public function test_qr_code_upload_success_is_preserved()
    {
        $fileTestCases = $this->generateValidFileUploadCases();
        
        foreach ($fileTestCases as $index => $testCase) {
            Setting::where('key', 'LIKE', 'donation.%')->delete();
            
            $formData = $this->getMinimalValidFormData();
            $formData['qr_code'] = $testCase['file'];
            
            $response = $this->actingAs($this->admin)
                ->post(route('admin.settings.donation.update'), $formData);

            // File upload should succeed (Requirement 3.3)
            $response->assertSessionHasNoErrors();
            $response->assertSessionHas('success');
            
            // Verify file is stored and database is updated
            $qrSetting = Setting::where('key', 'donation.qr_code')->first();
            $this->assertNotNull($qrSetting);
            Storage::disk('public')->assertExists($qrSetting->value);
            $this->assertEquals('image', $qrSetting->type);
        }
    }

    /**
     * Property 2.3: Database Transaction Success Preservation
     * 
     * **Validates: Requirements 3.4, 3.5**
     * 
     * Database transaction usage for data consistency must remain unchanged.
     * Normal database operations under optimal conditions must continue to work.
     */
    public function test_database_operations_success_is_preserved()
    {
        $transactionTestCases = $this->generateDatabaseOperationCases();
        
        foreach ($transactionTestCases as $index => $testCase) {
            Setting::where('key', 'LIKE', 'donation.%')->delete();
            
            $response = $this->actingAs($this->admin)
                ->post(route('admin.settings.donation.update'), $testCase['data']);

            // Database operations should succeed (Requirements 3.4, 3.5)
            $response->assertSessionHasNoErrors();
            $response->assertSessionHas('success');
            
            // Verify all settings are saved atomically
            $expectedSettings = [
                'donation.address' => $testCase['data']['address'],
                'donation.service_hours' => $testCase['data']['service_hours'],
                'donation.phone_number' => $testCase['data']['phone_number'],
                'donation.whatsapp_number' => $testCase['data']['whatsapp_number'],
                'donation.email' => $testCase['data']['email'],
            ];
            
            foreach ($expectedSettings as $key => $value) {
                $this->assertDatabaseHas('settings', [
                    'key' => $key,
                    'value' => $value,
                ]);
            }
        }
    }

    /**
     * Property 2.4: Access Control Preservation
     * 
     * **Validates: Requirements 3.6**
     * 
     * Access control and permissions must continue to work correctly.
     */
    public function test_access_control_is_preserved()
    {
        $formData = $this->getMinimalValidFormData();
        
        // Admin should have access (preserved behavior)
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.donation.update'), $formData);
        
        $response->assertSessionHasNoErrors();
        $response->assertSessionHas('success');
        
        // Member should not have access (preserved behavior)
        $member = User::factory()->create([
            'role' => 'member',
            'status' => 'approved',
        ]);
        
        $response = $this->actingAs($member)
            ->post(route('admin.settings.donation.update'), $formData);
        
        $response->assertStatus(403);
        
        // Guest should be redirected to login (preserved behavior)
        $response = $this->post(route('admin.settings.donation.update'), $formData);
        // For POST requests, guests get 403 instead of redirect
        $response->assertStatus(403);
    }

    /**
     * Property 2.5: Bank Account Integration Preservation
     * 
     * **Validates: Requirements 3.1, 3.6**
     * 
     * Bank account retrieval and display must continue to work correctly.
     */
    public function test_bank_account_integration_is_preserved()
    {
        // Create test bank accounts
        BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
            'display_order' => 1,
        ]);

        BankAccount::create([
            'account_number' => '0987654321',
            'bank_name' => 'Bank Mandiri',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Pembangunan & Pemeliharaan',
            'display_order' => 2,
        ]);

        // Access donation settings page
        $response = $this->actingAs($this->admin)
            ->get(route('admin.settings.donation'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->component('Admin/Settings/Donation')
                ->has('bankAccounts', 2)
        );
    }

    // ─── HELPER METHODS FOR GENERATING TEST CASES ─────────────────────────────

    /**
     * Generate various combinations of valid form data for property-based testing
     */
    private function generateValidFormDataCombinations(): array
    {
        $faker = \Faker\Factory::create('id_ID');
        $testCases = [];

        // Test case 1: Minimal valid data
        $testCases[] = [
            'address' => 'Jl. Gereja No. 1',
            'service_hours' => 'Senin - Jumat: 08:00 - 16:00',
            'phone_number' => '021-12345678',
            'whatsapp_number' => '081234567890',
            'email' => 'info@church.com',
        ];

        // Test case 2: Maximum length data
        $testCases[] = [
            'address' => str_repeat('A', 300), // Max 300 chars
            'service_hours' => str_repeat('B', 200), // Max 200 chars
            'phone_number' => str_repeat('1', 20), // Max 20 chars
            'whatsapp_number' => str_repeat('2', 20), // Max 20 chars
            'email' => 'test@example.com', // Valid email within limits
        ];

        // Test case 3: With QR code upload
        $testCases[] = [
            'address' => $faker->address,
            'service_hours' => 'Senin - Minggu: 06:00 - 21:00',
            'phone_number' => $faker->phoneNumber,
            'whatsapp_number' => '08' . $faker->numerify('##########'),
            'email' => $faker->email,
            'qr_code' => UploadedFile::fake()->image('qr_code.png', 500, 500),
        ];

        // Test case 4: Different valid formats
        $testCases[] = [
            'address' => "Jl. Merdeka No. 123\nKelurahan ABC\nKecamatan XYZ",
            'service_hours' => 'Setiap hari: 24 jam',
            'phone_number' => '(0281) 123-4567',
            'whatsapp_number' => '+62 812-3456-7890',
            'email' => 'donasi.gereja@example.org',
        ];

        // Test case 5: Indonesian characters and formatting
        $testCases[] = [
            'address' => 'Jl. Sudirman No. 45, RT 01/RW 02, Kelurahan Merdeka',
            'service_hours' => 'Senin-Jumat: 08.00-16.00 WIB, Sabtu: 08.00-12.00 WIB',
            'phone_number' => '0274-123456',
            'whatsapp_number' => '081234567890',
            'email' => 'info@gkimartadireja.org',
        ];

        return $testCases;
    }

    /**
     * Generate test cases for validation success scenarios
     */
    private function generateValidationSuccessCases(): array
    {
        return [
            [
                'description' => 'Standard valid data',
                'data' => [
                    'address' => 'Jl. Gereja No. 123, Jakarta',
                    'service_hours' => 'Senin - Jumat: 09:00 - 17:00',
                    'phone_number' => '021-12345678',
                    'whatsapp_number' => '081234567890',
                    'email' => 'donasi@church.com',
                ]
            ],
            [
                'description' => 'Edge case: minimum length data',
                'data' => [
                    'address' => 'A',
                    'service_hours' => 'B',
                    'phone_number' => '1',
                    'whatsapp_number' => '2',
                    'email' => 'a@b.c',
                ]
            ],
            [
                'description' => 'Edge case: maximum length data',
                'data' => [
                    'address' => str_repeat('X', 300),
                    'service_hours' => str_repeat('Y', 200),
                    'phone_number' => str_repeat('1', 20),
                    'whatsapp_number' => str_repeat('2', 20),
                    'email' => 'test@example.com', // Valid email
                ]
            ],
        ];
    }

    /**
     * Generate test cases for valid file uploads
     */
    private function generateValidFileUploadCases(): array
    {
        return [
            [
                'description' => 'JPEG QR code',
                'file' => UploadedFile::fake()->image('qr_code.jpg', 500, 500),
            ],
            [
                'description' => 'PNG QR code',
                'file' => UploadedFile::fake()->image('qr_code.png', 300, 300),
            ],
            [
                'description' => 'WebP QR code',
                'file' => UploadedFile::fake()->image('qr_code.webp', 400, 400),
            ],
            [
                'description' => 'Maximum size QR code (2MB)',
                'file' => UploadedFile::fake()->image('qr_code.png', 1000, 1000)->size(2048),
            ],
        ];
    }

    /**
     * Generate test cases for database operations
     */
    private function generateDatabaseOperationCases(): array
    {
        $faker = \Faker\Factory::create('id_ID');
        
        return [
            [
                'description' => 'Single transaction with all fields',
                'data' => [
                    'address' => $faker->address,
                    'service_hours' => 'Senin - Jumat: 08:00 - 16:00',
                    'phone_number' => $faker->phoneNumber,
                    'whatsapp_number' => '08' . $faker->numerify('##########'),
                    'email' => $faker->email,
                ]
            ],
            [
                'description' => 'Update existing settings',
                'data' => [
                    'address' => 'Updated Address',
                    'service_hours' => 'Updated Hours',
                    'phone_number' => 'Updated Phone',
                    'whatsapp_number' => 'Updated WhatsApp',
                    'email' => 'updated@email.com',
                ]
            ],
        ];
    }

    /**
     * Get minimal valid form data for testing
     */
    private function getMinimalValidFormData(): array
    {
        return [
            'address' => 'Jl. Gereja No. 123',
            'service_hours' => 'Senin - Jumat: 09:00 - 17:00',
            'phone_number' => '021-12345678',
            'whatsapp_number' => '081234567890',
            'email' => 'donasi@church.com',
        ];
    }
}