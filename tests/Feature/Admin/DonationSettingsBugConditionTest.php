<?php

namespace Tests\Feature\Admin;

use App\Models\User;
use App\Models\Setting;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

/**
 * Bug Condition Exploration Test for Donation Settings Data Loss
 * 
 * **CRITICAL**: This test MUST FAIL on unfixed code - failure confirms the bug exists
 * **DO NOT attempt to fix the test or the code when it fails**
 * **NOTE**: This test encodes the expected behavior - it will validate the fix when it passes after implementation
 * **GOAL**: Surface counterexamples that demonstrate the bug exists
 * 
 * **Validates: Requirements 2.2, 2.3, 2.6**
 */
class DonationSettingsBugConditionTest extends TestCase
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
     * Property 1: Bug Condition - Form Data Loss During Error Scenarios
     * 
     * Test that when donation settings form submission encounters validation errors, 
     * database failures, or file upload issues, the system preserves user input data 
     * and provides clear error feedback.
     * 
     * **EXPECTED OUTCOME**: Test FAILS (this is correct - it proves the bug exists)
     * 
     * @test
     */
    public function donation_form_preserves_user_input_and_provides_clear_error_feedback_during_failures()
    {
        // Test Case 1: Validation Error with Invalid QR Code Format
        $invalidFile = UploadedFile::fake()->create('invalid.txt', 1000);
        $formData = [
            'address' => 'Jl. Gereja Test No. 123, Jakarta Selatan',
            'service_hours' => 'Senin - Jumat: 08:00 - 16:00, Sabtu: 08:00 - 12:00',
            'phone_number' => '021-87654321',
            'whatsapp_number' => '081234567890',
            'email' => 'donasi@gkitest.org',
            'qr_code' => $invalidFile,
        ];

        $response = $this->actingAs($this->admin)
            ->from(route('admin.settings.donation'))
            ->post(route('admin.settings.donation.update'), $formData);

        // **BUG CONDITION**: When validation fails, the system should preserve user input
        // and provide clear error feedback, but currently it may lose the data
        
        // Expected behavior: Form data should be preserved via withInput()
        $response->assertRedirect(route('admin.settings.donation'));
        $response->assertSessionHasInput('address', 'Jl. Gereja Test No. 123, Jakarta Selatan');
        $response->assertSessionHasInput('service_hours', 'Senin - Jumat: 08:00 - 16:00, Sabtu: 08:00 - 12:00');
        $response->assertSessionHasInput('phone_number', '021-87654321');
        $response->assertSessionHasInput('whatsapp_number', '081234567890');
        $response->assertSessionHasInput('email', 'donasi@gkitest.org');
        
        // Expected behavior: Clear error message should be provided
        $response->assertSessionHasErrors('qr_code');
        $this->assertStringContainsString('gambar', session('errors')->first('qr_code'));

        // Test Case 2: Address Length Validation Error Scenario
        // Test that when validation fails due to field length, user input is preserved
        $longAddressFormData = [
            'address' => str_repeat('Very long address that exceeds limit ', 10), // Over 300 chars
            'service_hours' => 'Normal service hours that should be preserved',
            'phone_number' => '021-12345678',
            'whatsapp_number' => '081987654321',
            'email' => 'valid@example.com',
        ];

        $response2 = $this->actingAs($this->admin)
            ->from(route('admin.settings.donation'))
            ->post(route('admin.settings.donation.update'), $longAddressFormData);

        // **BUG CONDITION**: When address validation fails, other valid input should be preserved
        // Expected behavior: Form data should be preserved for user convenience
        $response2->assertRedirect(route('admin.settings.donation'));
        $response2->assertSessionHasErrors('address');
        $response2->assertSessionHasInput('service_hours', 'Normal service hours that should be preserved');
        $response2->assertSessionHasInput('phone_number', '021-12345678');
        $response2->assertSessionHasInput('whatsapp_number', '081987654321');
        $response2->assertSessionHasInput('email', 'valid@example.com');
        
        // Verify no data was saved due to validation failure
        $this->assertDatabaseMissing('settings', [
            'key' => 'donation.service_hours',
            'value' => 'Normal service hours that should be preserved',
        ]);

        // Test Case 3: Large File Upload Scenario
        // Test file upload validation error with oversized file
        $oversizedFile = UploadedFile::fake()->image('large_qr.jpg')->size(3000); // 3MB, over 2MB limit
        $mixedFormData = [
            'address' => 'Jl. Valid Address No. 456',
            'service_hours' => 'Senin - Jumat: 09:00 - 17:00',
            'phone_number' => '021-11111111',
            'whatsapp_number' => '081111111111',
            'email' => 'valid@church.org',
            'qr_code' => $oversizedFile,
        ];

        $response3 = $this->actingAs($this->admin)
            ->from(route('admin.settings.donation'))
            ->post(route('admin.settings.donation.update'), $mixedFormData);

        // **BUG CONDITION**: When file upload validation fails, other form data should be preserved
        // Expected behavior: Contact information should be preserved for retry
        $response3->assertRedirect(route('admin.settings.donation'));
        $response3->assertSessionHasErrors('qr_code');
        $response3->assertSessionHasInput('address', 'Jl. Valid Address No. 456');
        $response3->assertSessionHasInput('service_hours', 'Senin - Jumat: 09:00 - 17:00');
        $response3->assertSessionHasInput('phone_number', '021-11111111');
        $response3->assertSessionHasInput('whatsapp_number', '081111111111');
        $response3->assertSessionHasInput('email', 'valid@church.org');
        
        // Verify no data was saved when file validation failed
        $this->assertDatabaseMissing('settings', [
            'key' => 'donation.address',
            'value' => 'Jl. Valid Address No. 456',
        ]);

        // Verify no partial data was saved when errors occurred
        $this->assertDatabaseMissing('settings', [
            'key' => 'donation.address',
            'value' => 'Jl. Gereja Test No. 123, Jakarta Selatan',
        ]);
    }

    /**
     * Test specific edge case: Database constraint violation during transaction
     * This simulates a more realistic bug condition where database operations fail
     * 
     * @test
     */
    public function database_transaction_failure_preserves_form_input()
    {
        // Create a scenario where the database operation might fail
        // by attempting to create a setting with an extremely long key that might cause issues
        $formData = [
            'address' => 'Address that should be preserved on DB failure',
            'service_hours' => 'Hours that should be preserved on DB failure',
            'phone_number' => '021-99999999',
            'whatsapp_number' => '081999999999',
            'email' => 'preserve@test.com',
        ];

        // Mock the SettingsService to throw an exception during setMultiple
        $this->mock(\App\Services\SettingsService::class, function ($mock) {
            $mock->shouldReceive('setMultiple')
                 ->andThrow(new \Exception('Database constraint violation'));
        });

        $response = $this->actingAs($this->admin)
            ->from(route('admin.settings.donation'))
            ->post(route('admin.settings.donation.update'), $formData);

        // **BUG CONDITION**: When database operations fail, form input should be preserved
        // Expected behavior: User should see error message and form data should be preserved
        $response->assertRedirect(route('admin.settings.donation'));
        $response->assertSessionHas('error');
        $response->assertSessionHasInput('address', 'Address that should be preserved on DB failure');
        $response->assertSessionHasInput('service_hours', 'Hours that should be preserved on DB failure');
        $response->assertSessionHasInput('phone_number', '021-99999999');
        $response->assertSessionHasInput('whatsapp_number', '081999999999');
        $response->assertSessionHasInput('email', 'preserve@test.com');
        
        // Verify no data was saved due to the exception
        $this->assertDatabaseMissing('settings', [
            'key' => 'donation.address',
            'value' => 'Address that should be preserved on DB failure',
        ]);
    }

    /**
     * Test edge case: Image upload service failure during transaction
     * 
     * **UPDATED FOR TASK 3.2**: With granular validation, contact info should be saved
     * even when file upload fails (partial success scenario)
     * 
     * @test
     */
    public function image_upload_service_failure_preserves_form_input()
    {
        $validFile = UploadedFile::fake()->image('qr_code.png', 300, 300);
        $formData = [
            'address' => 'Address preserved during upload failure',
            'service_hours' => 'Hours preserved during upload failure',
            'phone_number' => '021-88888888',
            'whatsapp_number' => '081888888888',
            'email' => 'upload-fail@test.com',
            'qr_code' => $validFile,
        ];

        // Mock the ImageUploadService to throw an exception
        $this->mock(\App\Services\ImageUploadService::class, function ($mock) {
            $mock->shouldReceive('upload')
                 ->andThrow(new \RuntimeException('Storage disk full'));
        });

        $response = $this->actingAs($this->admin)
            ->from(route('admin.settings.donation'))
            ->post(route('admin.settings.donation.update'), $formData);

        // **BUG CONDITION**: When image upload fails, other form data should be preserved
        // **TASK 3.2 BEHAVIOR**: Contact info should be saved (partial success)
        // Expected behavior: User should see error and form data should be preserved for retry
        $response->assertRedirect(route('admin.settings.donation'));
        $response->assertSessionHas('error'); // Error about QR code
        $response->assertSessionHas('success'); // Success about contact info
        $response->assertSessionHasInput('address', 'Address preserved during upload failure');
        $response->assertSessionHasInput('service_hours', 'Hours preserved during upload failure');
        $response->assertSessionHasInput('phone_number', '021-88888888');
        $response->assertSessionHasInput('whatsapp_number', '081888888888');
        $response->assertSessionHasInput('email', 'upload-fail@test.com');
        
        // **TASK 3.2**: Contact info SHOULD be saved (partial success)
        // This is the new granular behavior - contact info saves even if file upload fails
        $this->assertDatabaseHas('settings', [
            'key' => 'donation.address',
            'value' => 'Address preserved during upload failure',
        ]);
        
        // But QR code should NOT be saved
        $this->assertDatabaseMissing('settings', [
            'key' => 'donation.qr_code',
        ]);
    }

    /**
     * Test specific validation error scenarios that should preserve form data
     * 
     * @test
     */
    public function validation_errors_preserve_all_form_fields()
    {
        $formDataWithErrors = [
            'address' => 'Valid address that should be preserved',
            'service_hours' => 'Valid service hours to preserve',
            'phone_number' => 'Valid phone to preserve',
            'whatsapp_number' => 'Valid whatsapp to preserve', 
            'email' => 'invalid-email-format', // This will cause validation error
        ];

        $response = $this->actingAs($this->admin)
            ->from(route('admin.settings.donation'))
            ->post(route('admin.settings.donation.update'), $formDataWithErrors);

        // **BUG CONDITION**: When email validation fails, all other valid data should be preserved
        $response->assertRedirect(route('admin.settings.donation'));
        $response->assertSessionHasErrors('email');
        
        // Expected behavior: All other fields should be preserved in session
        $response->assertSessionHasInput('address', 'Valid address that should be preserved');
        $response->assertSessionHasInput('service_hours', 'Valid service hours to preserve');
        $response->assertSessionHasInput('phone_number', 'Valid phone to preserve');
        $response->assertSessionHasInput('whatsapp_number', 'Valid whatsapp to preserve');
        
        // Verify no data was saved due to validation failure
        $this->assertDatabaseMissing('settings', [
            'key' => 'donation.address',
            'value' => 'Valid address that should be preserved',
        ]);
    }

    /**
     * Test that missing required fields preserve other entered data
     * 
     * @test  
     */
    public function missing_required_fields_preserve_entered_data()
    {
        $partialFormData = [
            'address' => 'Entered address should be preserved',
            'service_hours' => 'Entered hours should be preserved',
            // Missing required fields: phone_number, whatsapp_number, email
        ];

        $response = $this->actingAs($this->admin)
            ->from(route('admin.settings.donation'))
            ->post(route('admin.settings.donation.update'), $partialFormData);

        // **BUG CONDITION**: When required fields are missing, entered data should be preserved
        $response->assertRedirect(route('admin.settings.donation'));
        $response->assertSessionHasErrors(['phone_number', 'whatsapp_number', 'email']);
        
        // Expected behavior: Entered fields should be preserved for user convenience
        $response->assertSessionHasInput('address', 'Entered address should be preserved');
        $response->assertSessionHasInput('service_hours', 'Entered hours should be preserved');
        
        // Verify no partial data was saved
        $this->assertDatabaseMissing('settings', [
            'key' => 'donation.address',
            'value' => 'Entered address should be preserved',
        ]);
    }

    /**
     * Test race condition scenario with rapid form submissions
     * 
     * @test
     */
    public function rapid_form_submissions_handle_data_consistently()
    {
        $formData1 = [
            'address' => 'First submission address',
            'service_hours' => 'First submission hours',
            'phone_number' => '021-11111111',
            'whatsapp_number' => '081111111111',
            'email' => 'first@test.com',
        ];

        $formData2 = [
            'address' => 'Second submission address', 
            'service_hours' => 'Second submission hours',
            'phone_number' => '021-22222222',
            'whatsapp_number' => '081222222222',
            'email' => 'second@test.com',
        ];

        // Simulate rapid submissions that might cause race conditions
        $response1 = $this->actingAs($this->admin)
            ->post(route('admin.settings.donation.update'), $formData1);
            
        $response2 = $this->actingAs($this->admin)
            ->post(route('admin.settings.donation.update'), $formData2);

        // **BUG CONDITION**: System should handle concurrent requests gracefully
        // Expected behavior: Both requests should be processed sequentially without data corruption
        $response1->assertRedirect();
        $response2->assertRedirect();
        
        // Verify final state is consistent (second submission should win)
        $this->assertDatabaseHas('settings', [
            'key' => 'donation.address',
            'value' => 'Second submission address',
        ]);
        
        // Verify no mixed state from both submissions
        $this->assertDatabaseMissing('settings', [
            'key' => 'donation.address',
            'value' => 'First submission address',
        ]);
    }
}