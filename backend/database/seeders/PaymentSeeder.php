<?php

namespace Database\Seeders;

use App\Models\Payment;
use Illuminate\Database\Seeder;

class PaymentSeeder extends Seeder
{
    public function run(): void
    {
        $months = [1, 2, 3];
        $year = 2026;
        $types = [
            ['type' => 'security', 'amount' => 100000],
            ['type' => 'cleaning', 'amount' => 15000],
        ];

        for ($houseId = 1; $houseId <= 20; $houseId++) {
            foreach ($months as $month) {
                foreach ($types as $typeData) {
                    $isPaid = ($month < 3) || ($houseId <= 10);

                    Payment::create([
                        'house_id' => $houseId,
                        'resident_id' => $houseId,
                        'type' => $typeData['type'],
                        'amount' => $typeData['amount'],
                        'period_month' => $month,
                        'period_year' => $year,
                        'paid_at' => $isPaid ? now() : null,
                    ]);
                }
            }
        }
    }
}
