<?php

namespace Database\Factories;

use App\Models\Atestasi;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class AtestasiFactory extends Factory
{
    protected $model = Atestasi::class;

    public function definition(): array
    {
        return [
            'atestasi_number' => 'ANS-' . date('Y') . '-' . str_pad(fake()->unique()->numberBetween(1, 999), 3, '0', STR_PAD_LEFT),
            'user_id' => User::factory(),
            'destination_church' => 'GKI ' . fake()->city(),
            'destination_city' => fake()->city(),
            'reason' => fake()->sentence(),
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
