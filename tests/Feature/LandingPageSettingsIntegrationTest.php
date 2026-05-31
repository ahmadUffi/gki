<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\Setting;
use Illuminate\Foundation\Testing\RefreshDatabase;

class LandingPageSettingsIntegrationTest extends TestCase
{
    use RefreshDatabase;

    /** @test */
    public function landing_page_loads_with_default_settings_when_no_settings_exist()
    {
        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('LandingPage/Index')
            ->has('homepageSettings')
            ->has('footerSettings')
            ->has('pastors')
        );
    }

    /** @test */
    public function landing_page_uses_homepage_settings_when_configured()
    {
        // Create homepage settings
        Setting::create([
            'key' => 'homepage.pastor_name',
            'value' => 'Test Pastor Name',
            'type' => 'text',
            'group' => 'homepage',
        ]);

        Setting::create([
            'key' => 'homepage.pastor_quote',
            'value' => 'Test Pastor Quote',
            'type' => 'textarea',
            'group' => 'homepage',
        ]);

        Setting::create([
            'key' => 'homepage.pastor_bible_verse',
            'value' => 'Test Verse',
            'type' => 'text',
            'group' => 'homepage',
        ]);

        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('LandingPage/Index')
            ->has('homepageSettings')
            ->where('pastors.0.name', 'Test Pastor Name')
            ->where('pastors.0.motto', 'Test Pastor Quote')
            ->where('pastors.0.bible_verse', 'Test Verse')
        );
    }

    /** @test */
    public function landing_page_uses_footer_settings_when_configured()
    {
        // Create footer settings
        Setting::create([
            'key' => 'footer.youtube_url',
            'value' => 'https://youtube.com/test',
            'type' => 'url',
            'group' => 'footer',
        ]);

        Setting::create([
            'key' => 'footer.instagram_url',
            'value' => 'https://instagram.com/test',
            'type' => 'url',
            'group' => 'footer',
        ]);

        Setting::create([
            'key' => 'footer.phone_number',
            'value' => '123-456-7890',
            'type' => 'phone',
            'group' => 'footer',
        ]);

        Setting::create([
            'key' => 'footer.email',
            'value' => 'test@example.com',
            'type' => 'email',
            'group' => 'footer',
        ]);

        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('LandingPage/Index')
            ->has('footerSettings')
        );
    }

    /** @test */
    public function landing_page_falls_back_to_defaults_when_settings_are_empty()
    {
        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('LandingPage/Index')
            ->where('pastors.0.name', 'Pnt. Rahel Fenina Deborah, S.Fil')
            ->where('pastors.0.motto', '"Karena bagi Allah tidak ada yang mustahil." — Lukas 1:37')
            ->where('pastors.0.image', '/assets/images/pndt1.jpeg')
        );
    }
}
