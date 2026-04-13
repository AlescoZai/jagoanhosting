<?php

namespace Database\Seeders;

use App\Models\HouseResident;
use Illuminate\Database\Seeder;

class HouseResidentSeeder extends Seeder
{
    public function run(): void
    {
        for ($i = 1; $i <= 20; $i++) {
            HouseResident::create([
                'house_id' => $i,
                'resident_id' => $i,
                'is_head' => true,
                'start_date' => '2024-01-01',
                'end_date' => null,
            ]);
        }
    }
}
