<?php

namespace Database\Factories;

use App\Models\Pendeta;
use Illuminate\Database\Eloquent\Factories\Factory;

class PendetaFactory extends Factory
{
    protected $model = Pendeta::class;

    public function definition(): array
    {
        $startYear = $this->faker->numberBetween(2010, 2024);
        $endYear = $startYear + $this->faker->numberBetween(2, 5);
        
        $jabatanList = ['Pendeta', 'Pendeta / CAPEN / TPG', 'Penatua', 'Diaken'];
        $quotes = [
            'Melayani jemaat dengan fokus pada pertumbuhan rohani dan kepemimpinan gereja.',
            'Membimbing jemaat dengan kasih dan dedikasi penuh.',
            'Melayani dengan hati yang tulus dan penuh pengabdian.',
            'Memimpin dengan kebijaksanaan dan integritas.',
            'Melayani dengan penuh kasih dan dedikasi.',
            'Membimbing jemaat dengan hikmat dan kasih.',
        ];
        
        return [
            'nama_pendeta' => 'Pdt. ' . $this->faker->name(),
            'gambar' => 'https://images.unsplash.com/photo-' . $this->faker->numberBetween(1500000000000, 1600000000000) . '?q=80&w=387&auto=format&fit=crop',
            'jabatan' => $this->faker->randomElement($jabatanList),
            'quote' => $this->faker->randomElement($quotes),
            'order' => $this->faker->numberBetween(1, 10),
            'periode' => $startYear . '-' . $endYear,
            'selesai' => $this->faker->dateTimeBetween($startYear . '-01-01', $endYear . '-12-31'),
            'status' => $this->faker->randomElement(['active', 'inactive']),
        ];
    }
}
