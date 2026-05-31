<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class ImageUploadService
{
    /**
     * Upload an image file to storage.
     *
     * @param UploadedFile $file
     * @param string $directory
     * @param string|null $prefix
     * @return string
     * @throws \InvalidArgumentException
     * @throws \RuntimeException
     */
    public function upload(UploadedFile $file, string $directory, ?string $prefix = null): string
    {
        try {
            // Validate file is actually an image
            if (!in_array($file->getMimeType(), ['image/jpeg', 'image/png', 'image/webp'])) {
                throw new \InvalidArgumentException('File harus berupa gambar (JPEG, PNG, atau WebP)');
            }

            // Check file size (5MB max)
            if ($file->getSize() > 5 * 1024 * 1024) {
                throw new \InvalidArgumentException('Ukuran file maksimal 5MB');
            }

            // Generate unique filename
            $filename = ($prefix ? $prefix . '_' : '') . time() . '_' . uniqid() . '.' . $file->getClientOriginalExtension();

            // Store in public disk
            $path = $file->storeAs($directory, $filename, 'public');

            if (!$path) {
                throw new \RuntimeException('Gagal menyimpan file');
            }

            return $path;
        } catch (\Exception $e) {
            \Log::error('Image upload failed: ' . $e->getMessage());
            throw $e;
        }
    }

    /**
     * Delete an image file from storage.
     *
     * @param string $path
     * @return bool
     */
    public function delete(string $path): bool
    {
        if (Storage::disk('public')->exists($path)) {
            return Storage::disk('public')->delete($path);
        }

        return false;
    }

    /**
     * Replace an existing image with a new one.
     *
     * @param string $oldPath
     * @param UploadedFile $newFile
     * @param string $directory
     * @param string|null $prefix
     * @return string
     */
    public function replaceImage(string $oldPath, UploadedFile $newFile, string $directory, ?string $prefix = null): string
    {
        // Delete old image
        $this->delete($oldPath);

        // Upload new image
        return $this->upload($newFile, $directory, $prefix);
    }
}
