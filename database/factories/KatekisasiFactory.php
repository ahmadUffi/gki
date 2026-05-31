<?php

namespace Database\Factories;

use App\Models\Katekisasi;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class KatekisasiFactory extends Factory
{
    protected $model = Katekisasi::class;

    public function definition(): array
    {
        return [
            'katekisasi_number' => 'KAT-' . date('Y') . '-' . str_pad(fake()->unique()->numberBetween(1, 999), 3, '0', STR_PAD_LEFT),
            'user_id' => User::factory(),
            'form_data' => [
                'nama_lengkap' => fake()->name(),
                'alamat' => fake()->address(),
                'telepon' => fake()->phoneNumber(),
                'tempat_lahir' => fake()->city(),
                'tanggal_lahir' => fake()->date(),
                'jenis_kelamin' => fake()->randomElement(['Laki-laki', 'Perempuan']),
                'nama_ayah' => fake()->name('male'),
                'nama_ibu' => fake()->name('female'),
                'status_baptis' => fake()->randomElement(['Sudah', 'Belum']),
                'tanggal_baptis' => fake()->date(),
                'gereja_baptis' => 'GKI ' . fake()->city(),
                'pendidikan_terakhir' => fake()->randomElement(['SD', 'SMP', 'SMA', 'D3', 'S1', 'S2']),
                'pekerjaan' => fake()->jobTitle(),
                'motivasi' => fake()->sentence(),
                'tanggal_pengajuan' => now()->format('Y-m-d'),
            ],
            'status' => 'pending',
            'approved_by' => null,
            'approved_at' => null,
            'rejection_reason' => null,
            'document_path' => null,
        ];
    }

    public function approved(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'approved',
            'approved_by' => User::factory(),
            'approved_at' => now(),
        ]);
    }

    public function rejected(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'rejected',
            'approved_by' => User::factory(),
            'approved_at' => now(),
            'rejection_reason' => fake()->sentence(),
        ]);
    }

    public function pending(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'pending',
        ]);
    }
}
