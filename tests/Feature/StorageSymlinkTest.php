<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class StorageSymlinkTest extends TestCase
{
    /**
     * Test that storage symlink is properly configured.
     */
    public function test_storage_symlink_exists(): void
    {
        $publicStoragePath = public_path('storage');
        
        // Verify public/storage path exists (works for both symlinks and junctions)
        $this->assertTrue(
            file_exists($publicStoragePath),
            'Storage symlink/junction does not exist at public/storage'
        );
        
        // Verify storage/app/public directory exists
        $storageAppPublicPath = storage_path('app/public');
        $this->assertTrue(
            is_dir($storageAppPublicPath),
            'storage/app/public directory does not exist'
        );
        
        // The real test: verify that files in storage/app/public are accessible via public/storage
        // This works regardless of whether it's a symlink or junction
        $testFile = '.gitignore';
        if (file_exists($storageAppPublicPath . '/' . $testFile)) {
            $this->assertTrue(
                file_exists($publicStoragePath . '/' . $testFile),
                'Files in storage/app/public are not accessible via public/storage'
            );
        }
    }

    /**
     * Test that uploaded images are accessible via public URLs.
     */
    public function test_uploaded_images_are_accessible_via_public_urls(): void
    {
        // Create a test image in storage
        $testImagePath = 'test/test-image.jpg';
        Storage::disk('public')->put($testImagePath, 'fake-image-content');
        
        // Verify the file exists in storage
        $this->assertTrue(
            Storage::disk('public')->exists($testImagePath),
            'Test image was not created in storage'
        );
        
        // Verify the file is accessible via the public path
        $publicPath = storage_path('app/public/' . $testImagePath);
        $this->assertTrue(
            file_exists($publicPath),
            'Test image is not accessible at the expected storage path'
        );
        
        // Verify the file is accessible via the symlink
        $symlinkPath = public_path('storage/' . $testImagePath);
        $this->assertTrue(
            file_exists($symlinkPath),
            'Test image is not accessible via the public/storage symlink'
        );
        
        // Generate the public URL
        $url = Storage::disk('public')->url($testImagePath);
        $expectedUrl = config('app.url') . '/storage/' . $testImagePath;
        
        $this->assertEquals(
            $expectedUrl,
            $url,
            'Generated URL does not match expected format'
        );
        
        // Clean up
        Storage::disk('public')->delete($testImagePath);
    }

    /**
     * Test that existing agenda images are accessible.
     */
    public function test_existing_agenda_images_are_accessible(): void
    {
        $agendaImagePath = 'agendas/1777378450_1772252022825.jpeg';
        
        if (Storage::disk('public')->exists($agendaImagePath)) {
            // Verify the file is accessible via the symlink
            $symlinkPath = public_path('storage/' . $agendaImagePath);
            $this->assertTrue(
                file_exists($symlinkPath),
                'Existing agenda image is not accessible via the public/storage symlink'
            );
            
            // Generate the public URL
            $url = Storage::disk('public')->url($agendaImagePath);
            $this->assertStringContainsString(
                '/storage/agendas/',
                $url,
                'Generated URL does not contain the expected path'
            );
        } else {
            $this->markTestSkipped('No existing agenda images found to test');
        }
    }

    /**
     * Test that the public disk configuration is correct.
     */
    public function test_public_disk_configuration(): void
    {
        $publicDiskConfig = config('filesystems.disks.public');
        
        $this->assertEquals('local', $publicDiskConfig['driver']);
        $this->assertEquals(storage_path('app/public'), $publicDiskConfig['root']);
        $this->assertStringContainsString('/storage', $publicDiskConfig['url']);
        $this->assertEquals('public', $publicDiskConfig['visibility']);
    }
}
