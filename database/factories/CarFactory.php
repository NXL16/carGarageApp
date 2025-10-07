<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Car>
 */
class CarFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $makes = ['Toyota','Honda','BMW','Tesla','Ford','Mercedes','Audi','Hyundai','Kia','Chevrolet'];

        $models = ['Sedan','SUV','Coupe','Hatchback','Convertible','Truck','Van','Wagon','Sport','Electric'];

        $colors = ['Red','Blue','Black','White','Silver','Green','Yellow','Gray','Orange','Brown'];
        
        return [
            'make' => $this->faker->randomElement($makes),
            'model' => $this->faker->randomElement($models),
            'year' => $this->faker->numberBetween(2000, 2025),
            'price' => $this->faker->randomFloat(2, 10000, 200000),
            'color' => $this->faker->randomElement($colors),
            'description' => $this->faker->optional()->sentence(),
        ];
    }
}
