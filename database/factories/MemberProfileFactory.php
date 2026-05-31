<?php

namespace Database\Factories;

use App\Models\MemberProfile;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class MemberProfileFactory extends Factory
{
    protected $model = MemberProfile::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'nomor_id' => 'GKI-' . fake()->unique()->numberBetween(1000, 9999),
            'nik' => fake()->numerify('################'),
            'birth_place' => fake()->city(),
            'birth_date' => fake()->date(),
            'gender' => fake()->randomElement(['Laki-laki', 'Perempuan']),
            'address' => fake()->address(),
            'postal_code' => fake()->postcode(),
            'marital_status' => fake()->randomElement(['Belum Menikah', 'Menikah', 'Cerai', 'Duda/Janda']),
            'father_name' => fake()->name('male'),
            'mother_name' => fake()->name('female'),
            'status_baptis' => fake()->randomElement(['Sudah', 'Belum']),
            'baptism_date' => fake()->date(),
            'baptism_place' => 'GKI ' . fake()->city(),
            'education' => fake()->randomElement(['SD', 'SMP', 'SMA', 'D3', 'S1', 'S2', 'S3']),
            'occupation' => fake()->jobTitle(),
            'previous_church' => 'GKI ' . fake()->city(),
            'sidi_date' => fake()->date(),
            'nomor_induk_gereja' => 'NIG-' . fake()->unique()->numberBetween(1000, 9999),
        ];
    }
}
