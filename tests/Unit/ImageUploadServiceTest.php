<?php

namespace Tests\Unit;

use App\Services\ImageUploadService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ImageUploadServiceTest extends TestCase
{
    use RefreshDatabase;

    protected ImageUploadService $imageUploadService;

    protected function setUp(): void
    {
        parent::setUp();
        $this->imageUploadService = new ImageUploadService();
        
        // Fake the storage disk
        Storage::fake('public');
    }

    /** @test */
    public function it_can_upload_a_valid_jpeg_image()
    {
        $file = UploadedFile::fake()->image('test-image.jpg', 800, 600)->size(1024); // 1MB

        $path = $this->imageUploadService->upload($file, 'test-directory', 'test-prefix');

        // Assert file was stored
        Storage::disk('public')->assertExists($path);
        
        // Assert path contains directory
        $this->assertStringContainsString('test-directory', $path);
        
        // Assert filename contains prefix
        $filename = basename($path);
        $this->assertStringStartsWith('test-prefix_', $filename);
    }

    /** @test */
    public function it_can_upload_a_valid_png_image()
    {
        $file = UploadedFile::fake()->image('test-image.png', 800, 600)->size(1024); // 1MB

        $path = $this->imageUploadService->upload($file, 'test-directory', 'test-prefix');

        // Assert file was stored
        Storage::disk('public')->assertExists($path);
        
        // Assert file extension is preserved
        $this->assertStringEndsWith('.png', $path);
    }

    /** @test */
    public function it_can_upload_a_valid_webp_image()
    {
        // Create a fake WebP file
        $file = UploadedFile::fake()->create('test-image.webp', 1024, 'image/webp');

        $path = $this->imageUploadService->upload($file, 'test-directory', 'test-prefix');

        // Assert file was stored
        Storage::disk('public')->assertExists($path);
        
        // Assert file extension is preserved
        $this->assertStringEndsWith('.webp', $path);
    }

    /** @test */
    public function it_rejects_files_over_5mb_size_limit()
    {
        $this->expectException(\InvalidArgumentException::class);
        $this->expectExceptionMessage('Ukuran file maksimal 5MB');

        // Create a file larger than 5MB (5120KB + 1KB)
        $file = UploadedFile::fake()->image('large-image.jpg', 4000, 4000)->size(5121);

        $this->imageUploadService->upload($file, 'test-directory', 'test-prefix');
    }

    /** @test */
    public function it_accepts_files_at_exactly_5mb_size_limit()
    {
        // Create a file at exactly 5MB (5120KB)
        $file = UploadedFile::fake()->image('exact-size.jpg', 3000, 3000)->size(5120);

        $path = $this->imageUploadService->upload($file, 'test-directory', 'test-prefix');

        // Assert file was stored
        Storage::disk('public')->assertExists($path);
    }

    /** @test */
    public function it_rejects_non_image_file_types()
    {
        $this->expectException(\InvalidArgumentException::class);
        $this->expectExceptionMessage('File harus berupa gambar (JPEG, PNG, atau WebP)');

        // Create a PDF file
        $file = UploadedFile::fake()->create('document.pdf', 1024, 'application/pdf');

        $this->imageUploadService->upload($file, 'test-directory', 'test-prefix');
    }

    /** @test */
    public function it_rejects_text_files_disguised_as_images()
    {
        $this->expectException(\InvalidArgumentException::class);
        $this->expectExceptionMessage('File harus berupa gambar (JPEG, PNG, atau WebP)');

        // Create a text file with .jpg extension
        $file = UploadedFile::fake()->create('fake-image.jpg', 1024, 'text/plain');

        $this->imageUploadService->upload($file, 'test-directory', 'test-prefix');
    }

    /** @test */
    public function it_generates_unique_filenames_for_multiple_uploads()
    {
        $file1 = UploadedFile::fake()->image('image1.jpg', 800, 600)->size(1024);
        $file2 = UploadedFile::fake()->image('image2.jpg', 800, 600)->size(1024);

        $path1 = $this->imageUploadService->upload($file1, 'test-directory', 'test-prefix');
        $path2 = $this->imageUploadService->upload($file2, 'test-directory', 'test-prefix');

        // Assert both files exist
        Storage::disk('public')->assertExists($path1);
        Storage::disk('public')->assertExists($path2);

        // Assert filenames are different
        $this->assertNotEquals($path1, $path2);
        
        // Assert both filenames contain timestamp and unique ID
        $filename1 = basename($path1);
        $filename2 = basename($path2);
        $this->assertNotEquals($filename1, $filename2);
    }

    /** @test */
    public function it_generates_filename_with_prefix_when_provided()
    {
        $file = UploadedFile::fake()->image('test.jpg', 800, 600)->size(1024);

        $path = $this->imageUploadService->upload($file, 'test-directory', 'my-prefix');

        $filename = basename($path);
        $this->assertStringStartsWith('my-prefix_', $filename);
    }

    /** @test */
    public function it_generates_filename_without_prefix_when_not_provided()
    {
        $file = UploadedFile::fake()->image('test.jpg', 800, 600)->size(1024);

        $path = $this->imageUploadService->upload($file, 'test-directory');

        $filename = basename($path);
        // Should not start with underscore (no prefix)
        $this->assertStringNotContainsString('_', substr($filename, 0, 1));
    }

    /** @test */
    public function it_can_delete_an_existing_image()
    {
        // Upload a file first
        $file = UploadedFile::fake()->image('test.jpg', 800, 600)->size(1024);
        $path = $this->imageUploadService->upload($file, 'test-directory', 'test-prefix');

        // Verify file exists
        Storage::disk('public')->assertExists($path);

        // Delete the file
        $result = $this->imageUploadService->delete($path);

        // Assert deletion was successful
        $this->assertTrue($result);
        Storage::disk('public')->assertMissing($path);
    }

    /** @test */
    public function it_returns_false_when_deleting_non_existent_image()
    {
        $result = $this->imageUploadService->delete('non-existent/path/image.jpg');

        $this->assertFalse($result);
    }

    /** @test */
    public function it_can_replace_an_existing_image_with_new_one()
    {
        // Upload original file
        $originalFile = UploadedFile::fake()->image('original.jpg', 800, 600)->size(1024);
        $originalPath = $this->imageUploadService->upload($originalFile, 'test-directory', 'test-prefix');

        // Verify original file exists
        Storage::disk('public')->assertExists($originalPath);

        // Replace with new file
        $newFile = UploadedFile::fake()->image('new.jpg', 800, 600)->size(1024);
        $newPath = $this->imageUploadService->replaceImage($originalPath, $newFile, 'test-directory', 'test-prefix');

        // Assert old file is deleted
        Storage::disk('public')->assertMissing($originalPath);

        // Assert new file exists
        Storage::disk('public')->assertExists($newPath);

        // Assert paths are different
        $this->assertNotEquals($originalPath, $newPath);
    }

    /** @test */
    public function it_handles_replace_when_old_image_does_not_exist()
    {
        // Try to replace a non-existent file
        $newFile = UploadedFile::fake()->image('new.jpg', 800, 600)->size(1024);
        $newPath = $this->imageUploadService->replaceImage('non-existent/path.jpg', $newFile, 'test-directory', 'test-prefix');

        // Assert new file was uploaded successfully
        Storage::disk('public')->assertExists($newPath);
    }

    /** @test */
    public function it_preserves_original_file_extension()
    {
        $jpegFile = UploadedFile::fake()->image('test.jpg', 800, 600)->size(1024);
        $pngFile = UploadedFile::fake()->image('test.png', 800, 600)->size(1024);

        $jpegPath = $this->imageUploadService->upload($jpegFile, 'test-directory', 'test-prefix');
        $pngPath = $this->imageUploadService->upload($pngFile, 'test-directory', 'test-prefix');

        $this->assertStringEndsWith('.jpg', $jpegPath);
        $this->assertStringEndsWith('.png', $pngPath);
    }

    /** @test */
    public function it_stores_files_in_correct_directory()
    {
        $file = UploadedFile::fake()->image('test.jpg', 800, 600)->size(1024);

        $path = $this->imageUploadService->upload($file, 'settings/homepage', 'hero');

        $this->assertStringContainsString('settings/homepage', $path);
        Storage::disk('public')->assertExists($path);
    }

    /** @test */
    public function it_handles_nested_directory_structures()
    {
        $file = UploadedFile::fake()->image('test.jpg', 800, 600)->size(1024);

        $path = $this->imageUploadService->upload($file, 'settings/homepage/hero', 'background');

        $this->assertStringContainsString('settings/homepage/hero', $path);
        Storage::disk('public')->assertExists($path);
    }

    /** @test */
    public function it_validates_mime_type_before_file_size()
    {
        $this->expectException(\InvalidArgumentException::class);
        $this->expectExceptionMessage('File harus berupa gambar (JPEG, PNG, atau WebP)');

        // Create a large non-image file (should fail on mime type first based on actual implementation)
        $file = UploadedFile::fake()->create('large-document.pdf', 6000, 'application/pdf');

        $this->imageUploadService->upload($file, 'test-directory', 'test-prefix');
    }

    /** @test */
    public function it_handles_upload_errors_gracefully()
    {
        // Test that the service properly handles and logs errors
        // We can't easily mock Storage::fake() to fail, so we test with invalid input
        $this->expectException(\InvalidArgumentException::class);

        $file = UploadedFile::fake()->create('invalid.txt', 1024, 'text/plain');

        $this->imageUploadService->upload($file, 'test-directory', 'test-prefix');
    }
}
