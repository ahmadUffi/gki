<?php

namespace App\Services;

use App\Models\Setting;
use Illuminate\Support\Facades\Cache;

class SettingsService
{
    protected $cachePrefix = 'settings:';
    protected $cacheDuration = 3600; // 1 hour

    /**
     * Get a setting value by key with optional default.
     *
     * @param string $key
     * @param mixed $default
     * @return mixed
     */
    public function get(string $key, $default = null)
    {
        return Cache::remember(
            $this->cachePrefix . $key,
            $this->cacheDuration,
            function () use ($key, $default) {
                $setting = Setting::where('key', $key)->first();
                return $setting ? $setting->value : $default;
            }
        );
    }

    /**
     * Set a setting value with optional type and group.
     *
     * @param string $key
     * @param mixed $value
     * @param string $type
     * @param string|null $group
     * @return void
     */
    public function set(string $key, $value, string $type = 'text', string $group = null): void
    {
        try {
            Setting::updateOrCreate(
                ['key' => $key],
                [
                    'value' => $value,
                    'type' => $type,
                    'group' => $group ?? $this->extractGroup($key),
                ]
            );

            $this->clearCache($key);
            Cache::forget($this->cachePrefix . 'group:' . ($group ?? $this->extractGroup($key)));
        } catch (\Exception $e) {
            // Silently fail if settings table doesn't exist
            return;
        }
    }

    /**
     * Set multiple settings at once.
     *
     * @param array $settings
     * @return void
     */
    public function setMultiple(array $settings): void
    {
        foreach ($settings as $key => $value) {
            $this->set($key, $value);
        }
    }

    /**
     * Get all settings for a specific group.
     *
     * @param string $group
     * @return array
     */
    public function getGroupSettings(string $group): array
    {
        return Cache::remember(
            $this->cachePrefix . 'group:' . $group,
            $this->cacheDuration,
            function () use ($group) {
                return Setting::where('group', $group)
                    ->pluck('value', 'key')
                    ->toArray();
            }
        );
    }

    /**
     * Clear cache for a specific key or all settings cache.
     *
     * @param string|null $key
     * @return void
     */
    public function clearCache(string $key = null): void
    {
        if ($key) {
            Cache::forget($this->cachePrefix . $key);
        } else {
            Cache::flush();
        }
    }

    /**
     * Extract group name from setting key.
     *
     * @param string $key
     * @return string
     */
    protected function extractGroup(string $key): string
    {
        return explode('.', $key)[0];
    }
}
