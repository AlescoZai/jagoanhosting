<?php

namespace Database\Seeders;

use App\Models\ExpenseCategory;
use Illuminate\Database\Seeder;

class ExpenseCategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            'Gaji Satpam',
            'Listrik',
            'Perbaikan Jalan',
            'Perbaikan Drainase',
            'Lain-lain',
        ];

        foreach ($categories as $name) {
            ExpenseCategory::create(['name' => $name]);
        }
    }
}
