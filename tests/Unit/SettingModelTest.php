<?php

namespace Tests\Unit;

use App\Models\Setting;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

/**
 * Unit tests for Setting model
 * 
 * **Validates: Requirements 14.1**
 */
class SettingModelTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Test that a Setting can be created with valid data
     */
    public function test_setting_can_be_created_with_valid_data(): void
    {
        $setting = Setting::create([
            'key' => 'homepage.hero_background',
            'value' => '/storage/settings/homepage/hero_background_123.jpg',
            'type' => 'image',
            'group' => 'homepage',
            'description' => 'Hero background image for homepage',
        ]);

        $this->assertInstanceOf(Setting::class, $setting);
        $this->assertDatabaseHas('settings', [
            'key' => 'homepage.hero_background',
            'value' => '/storage/settings/homepage/hero_background_123.jpg',
            'type' => 'image',
            'group' => 'homepage',
        ]);
    }

    /**
     * Test that a Setting can be retrieved from database
     */
    public function test_setting_can_be_retrieved_from_database(): void
    {
        // Create a setting
        Setting::create([
            'key' => 'footer.phone_number',
            'value' => '+62 123 456 7890',
            'type' => 'phone',
            'group' => 'footer',
        ]);

        // Retrieve the setting
        $setting = Setting::where('key', 'footer.phone_number')->first();

        $this->assertNotNull($setting);
        $this->assertEquals('footer.phone_number', $setting->key);
        $this->assertEquals('+62 123 456 7890', $setting->value);
        $this->assertEquals('phone', $setting->type);
        $this->assertEquals('footer', $setting->group);
    }

    /**
     * Test scopeByGroup filters settings correctly
     */
    public function test_scope_by_group_filters_correctly(): void
    {
        // Create settings in different groups
        Setting::create([
            'key' => 'homepage.hero_background',
            'value' => '/storage/hero.jpg',
            'type' => 'image',
            'group' => 'homepage',
        ]);

        Setting::create([
            'key' => 'homepage.pastor_name',
            'value' => 'John Doe',
            'type' => 'text',
            'group' => 'homepage',
        ]);

        Setting::create([
            'key' => 'footer.phone_number',
            'value' => '+62 123 456 7890',
            'type' => 'phone',
            'group' => 'footer',
        ]);

        Setting::create([
            'key' => 'donation.address',
            'value' => 'Jl. Example No. 123',
            'type' => 'textarea',
            'group' => 'donation',
        ]);

        // Test byGroup scope for homepage
        $homepageSettings = Setting::byGroup('homepage')->get();
        $this->assertCount(2, $homepageSettings);
        $this->assertTrue($homepageSettings->every(fn($s) => $s->group === 'homepage'));

        // Test byGroup scope for footer
        $footerSettings = Setting::byGroup('footer')->get();
        $this->assertCount(1, $footerSettings);
        $this->assertEquals('footer', $footerSettings->first()->group);

        // Test byGroup scope for donation
        $donationSettings = Setting::byGroup('donation')->get();
        $this->assertCount(1, $donationSettings);
        $this->assertEquals('donation', $donationSettings->first()->group);
    }

    /**
     * Test scopeByKey filters settings correctly
     */
    public function test_scope_by_key_filters_correctly(): void
    {
        // Create multiple settings
        Setting::create([
            'key' => 'homepage.hero_background',
            'value' => '/storage/hero.jpg',
            'type' => 'image',
            'group' => 'homepage',
        ]);

        Setting::create([
            'key' => 'footer.phone_number',
            'value' => '+62 123 456 7890',
            'type' => 'phone',
            'group' => 'footer',
        ]);

        // Test byKey scope
        $setting = Setting::byKey('homepage.hero_background')->first();
        $this->assertNotNull($setting);
        $this->assertEquals('homepage.hero_background', $setting->key);
        $this->assertEquals('/storage/hero.jpg', $setting->value);

        // Test byKey scope with different key
        $setting2 = Setting::byKey('footer.phone_number')->first();
        $this->assertNotNull($setting2);
        $this->assertEquals('footer.phone_number', $setting2->key);
        $this->assertEquals('+62 123 456 7890', $setting2->value);

        // Test byKey scope with non-existent key
        $nonExistent = Setting::byKey('non.existent.key')->first();
        $this->assertNull($nonExistent);
    }

    /**
     * Test that fillable fields work as expected
     */
    public function test_fillable_fields_work_correctly(): void
    {
        $data = [
            'key' => 'test.setting',
            'value' => 'test value',
            'type' => 'text',
            'group' => 'test',
            'description' => 'Test description',
        ];

        $setting = Setting::create($data);

        // Verify all fillable fields are set
        $this->assertEquals('test.setting', $setting->key);
        $this->assertEquals('test value', $setting->value);
        $this->assertEquals('text', $setting->type);
        $this->assertEquals('test', $setting->group);
        $this->assertEquals('Test description', $setting->description);
    }

    /**
     * Test that mass assignment works with fillable fields
     */
    public function test_mass_assignment_respects_fillable_fields(): void
    {
        $setting = new Setting();
        
        $setting->fill([
            'key' => 'donation.qr_code',
            'value' => '/storage/qr.png',
            'type' => 'image',
            'group' => 'donation',
            'description' => 'QR code for donations',
        ]);

        $setting->save();

        $this->assertDatabaseHas('settings', [
            'key' => 'donation.qr_code',
            'value' => '/storage/qr.png',
            'type' => 'image',
            'group' => 'donation',
            'description' => 'QR code for donations',
        ]);
    }

    /**
     * Test that timestamp casts work correctly
     */
    public function test_timestamp_casts_work_correctly(): void
    {
        $setting = Setting::create([
            'key' => 'test.timestamp',
            'value' => 'test',
            'type' => 'text',
            'group' => 'test',
        ]);

        // Refresh to get the timestamps from database
        $setting->refresh();

        // Test that created_at is cast to datetime
        $this->assertInstanceOf(\Illuminate\Support\Carbon::class, $setting->created_at);
        $this->assertNotNull($setting->created_at);

        // Test that updated_at is cast to datetime
        $this->assertInstanceOf(\Illuminate\Support\Carbon::class, $setting->updated_at);
        $this->assertNotNull($setting->updated_at);

        // Test that timestamps can be formatted
        $this->assertIsString($setting->created_at->toDateTimeString());
        $this->assertIsString($setting->updated_at->toDateTimeString());
    }

    /**
     * Test that updating a setting updates the updated_at timestamp
     */
    public function test_updating_setting_updates_timestamp(): void
    {
        $setting = Setting::create([
            'key' => 'test.update',
            'value' => 'original value',
            'type' => 'text',
            'group' => 'test',
        ]);

        $originalUpdatedAt = $setting->updated_at;

        // Wait a moment to ensure timestamp difference
        sleep(1);

        // Update the setting
        $setting->update(['value' => 'updated value']);

        // Refresh from database
        $setting->refresh();

        $this->assertEquals('updated value', $setting->value);
        $this->assertNotEquals($originalUpdatedAt, $setting->updated_at);
        $this->assertTrue($setting->updated_at->greaterThan($originalUpdatedAt));
    }

    /**
     * Test that key field is unique
     */
    public function test_key_field_is_unique(): void
    {
        Setting::create([
            'key' => 'unique.key',
            'value' => 'first value',
            'type' => 'text',
            'group' => 'test',
        ]);

        // Attempt to create another setting with the same key should fail
        $this->expectException(\Illuminate\Database\QueryException::class);

        Setting::create([
            'key' => 'unique.key',
            'value' => 'second value',
            'type' => 'text',
            'group' => 'test',
        ]);
    }

    /**
     * Test that nullable fields can be null
     */
    public function test_nullable_fields_can_be_null(): void
    {
        $setting = Setting::create([
            'key' => 'test.nullable',
            'value' => null,
            'type' => 'text',
            'group' => 'test',
            'description' => null,
        ]);

        $this->assertNull($setting->value);
        $this->assertNull($setting->description);
        $this->assertDatabaseHas('settings', [
            'key' => 'test.nullable',
            'value' => null,
            'description' => null,
        ]);
    }

    /**
     * Test combining scopes
     */
    public function test_combining_scopes(): void
    {
        // Create settings
        Setting::create([
            'key' => 'homepage.hero_background',
            'value' => '/storage/hero.jpg',
            'type' => 'image',
            'group' => 'homepage',
        ]);

        Setting::create([
            'key' => 'homepage.pastor_name',
            'value' => 'John Doe',
            'type' => 'text',
            'group' => 'homepage',
        ]);

        // Test combining byGroup and byKey scopes
        $setting = Setting::byGroup('homepage')
            ->byKey('homepage.hero_background')
            ->first();

        $this->assertNotNull($setting);
        $this->assertEquals('homepage.hero_background', $setting->key);
        $this->assertEquals('homepage', $setting->group);
    }

    /**
     * Test that default type value is 'text'
     */
    public function test_default_type_is_text(): void
    {
        $setting = Setting::create([
            'key' => 'test.default.type',
            'value' => 'test value',
            'group' => 'test',
        ]);

        // Refresh to get the default value from database
        $setting->refresh();

        $this->assertEquals('text', $setting->type);
    }

    /**
     * Test all valid type enum values
     */
    public function test_all_valid_type_enum_values(): void
    {
        $validTypes = ['text', 'textarea', 'image', 'url', 'email', 'phone'];

        foreach ($validTypes as $type) {
            $setting = Setting::create([
                'key' => "test.type.{$type}",
                'value' => 'test value',
                'type' => $type,
                'group' => 'test',
            ]);

            $this->assertEquals($type, $setting->type);
        }

        // Verify all settings were created
        $this->assertCount(count($validTypes), Setting::where('group', 'test')->get());
    }
}
