<?php

namespace Tests\Unit;

use App\Models\Setting;
use App\Services\SettingsService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Cache;
use Tests\TestCase;

class SettingsServiceTest extends TestCase
{
    use RefreshDatabase;

    protected SettingsService $settingsService;

    protected function setUp(): void
    {
        parent::setUp();
        $this->settingsService = new SettingsService();
        Cache::flush();
    }

    /** @test */
    public function it_can_get_a_setting_value()
    {
        Setting::create([
            'key' => 'homepage.hero_background',
            'value' => '/images/hero.jpg',
            'type' => 'image',
            'group' => 'homepage',
        ]);

        $value = $this->settingsService->get('homepage.hero_background');

        $this->assertEquals('/images/hero.jpg', $value);
    }

    /** @test */
    public function it_returns_default_value_when_setting_does_not_exist()
    {
        $value = $this->settingsService->get('nonexistent.key', 'default_value');

        $this->assertEquals('default_value', $value);
    }

    /** @test */
    public function it_caches_setting_values()
    {
        Setting::create([
            'key' => 'homepage.pastor_name',
            'value' => 'Pastor John',
            'type' => 'text',
            'group' => 'homepage',
        ]);

        // First call - should hit database
        $value1 = $this->settingsService->get('homepage.pastor_name');

        // Modify database directly
        Setting::where('key', 'homepage.pastor_name')->update(['value' => 'Pastor Jane']);

        // Second call - should return cached value
        $value2 = $this->settingsService->get('homepage.pastor_name');

        $this->assertEquals('Pastor John', $value1);
        $this->assertEquals('Pastor John', $value2); // Still cached
    }

    /** @test */
    public function it_can_set_a_setting_value()
    {
        $this->settingsService->set('homepage.hero_background', '/images/new-hero.jpg', 'image', 'homepage');

        $this->assertDatabaseHas('settings', [
            'key' => 'homepage.hero_background',
            'value' => '/images/new-hero.jpg',
            'type' => 'image',
            'group' => 'homepage',
        ]);
    }

    /** @test */
    public function it_updates_existing_setting_when_setting_with_same_key()
    {
        Setting::create([
            'key' => 'homepage.pastor_name',
            'value' => 'Pastor John',
            'type' => 'text',
            'group' => 'homepage',
        ]);

        $this->settingsService->set('homepage.pastor_name', 'Pastor Jane', 'text', 'homepage');

        $this->assertDatabaseHas('settings', [
            'key' => 'homepage.pastor_name',
            'value' => 'Pastor Jane',
        ]);

        $this->assertEquals(1, Setting::where('key', 'homepage.pastor_name')->count());
    }

    /** @test */
    public function it_extracts_group_from_key_when_group_not_provided()
    {
        $this->settingsService->set('footer.phone_number', '123456789');

        $this->assertDatabaseHas('settings', [
            'key' => 'footer.phone_number',
            'value' => '123456789',
            'group' => 'footer',
        ]);
    }

    /** @test */
    public function it_invalidates_cache_when_setting_is_updated()
    {
        Setting::create([
            'key' => 'homepage.pastor_name',
            'value' => 'Pastor John',
            'type' => 'text',
            'group' => 'homepage',
        ]);

        // Cache the value
        $value1 = $this->settingsService->get('homepage.pastor_name');

        // Update the setting
        $this->settingsService->set('homepage.pastor_name', 'Pastor Jane');

        // Get the value again - should be updated
        $value2 = $this->settingsService->get('homepage.pastor_name');

        $this->assertEquals('Pastor John', $value1);
        $this->assertEquals('Pastor Jane', $value2);
    }

    /** @test */
    public function it_can_set_multiple_settings_at_once()
    {
        $settings = [
            'homepage.pastor_name' => 'Pastor John',
            'homepage.pastor_quote' => 'Love one another',
            'homepage.pastor_bible_verse' => 'John 13:34',
        ];

        $this->settingsService->setMultiple($settings);

        $this->assertDatabaseHas('settings', [
            'key' => 'homepage.pastor_name',
            'value' => 'Pastor John',
        ]);

        $this->assertDatabaseHas('settings', [
            'key' => 'homepage.pastor_quote',
            'value' => 'Love one another',
        ]);

        $this->assertDatabaseHas('settings', [
            'key' => 'homepage.pastor_bible_verse',
            'value' => 'John 13:34',
        ]);
    }

    /** @test */
    public function it_can_get_all_settings_for_a_group()
    {
        Setting::create([
            'key' => 'homepage.hero_background',
            'value' => '/images/hero.jpg',
            'type' => 'image',
            'group' => 'homepage',
        ]);

        Setting::create([
            'key' => 'homepage.pastor_name',
            'value' => 'Pastor John',
            'type' => 'text',
            'group' => 'homepage',
        ]);

        Setting::create([
            'key' => 'footer.phone_number',
            'value' => '123456789',
            'type' => 'phone',
            'group' => 'footer',
        ]);

        $homepageSettings = $this->settingsService->getGroupSettings('homepage');

        $this->assertCount(2, $homepageSettings);
        $this->assertEquals('/images/hero.jpg', $homepageSettings['homepage.hero_background']);
        $this->assertEquals('Pastor John', $homepageSettings['homepage.pastor_name']);
        $this->assertArrayNotHasKey('footer.phone_number', $homepageSettings);
    }

    /** @test */
    public function it_caches_group_settings()
    {
        Setting::create([
            'key' => 'homepage.hero_background',
            'value' => '/images/hero.jpg',
            'type' => 'image',
            'group' => 'homepage',
        ]);

        // First call - should hit database
        $settings1 = $this->settingsService->getGroupSettings('homepage');

        // Add new setting directly to database
        Setting::create([
            'key' => 'homepage.pastor_name',
            'value' => 'Pastor John',
            'type' => 'text',
            'group' => 'homepage',
        ]);

        // Second call - should return cached value
        $settings2 = $this->settingsService->getGroupSettings('homepage');

        $this->assertCount(1, $settings1);
        $this->assertCount(1, $settings2); // Still cached, doesn't include new setting
    }

    /** @test */
    public function it_can_clear_cache_for_specific_key()
    {
        Setting::create([
            'key' => 'homepage.pastor_name',
            'value' => 'Pastor John',
            'type' => 'text',
            'group' => 'homepage',
        ]);

        // Cache the value
        $this->settingsService->get('homepage.pastor_name');

        // Update database directly
        Setting::where('key', 'homepage.pastor_name')->update(['value' => 'Pastor Jane']);

        // Clear cache for this key
        $this->settingsService->clearCache('homepage.pastor_name');

        // Get value again - should be updated
        $value = $this->settingsService->get('homepage.pastor_name');

        $this->assertEquals('Pastor Jane', $value);
    }

    /** @test */
    public function it_returns_empty_array_when_group_has_no_settings()
    {
        $settings = $this->settingsService->getGroupSettings('nonexistent_group');

        $this->assertIsArray($settings);
        $this->assertEmpty($settings);
    }
}
