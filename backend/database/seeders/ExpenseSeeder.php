<?php

namespace Database\Seeders;

use App\Models\Expense;
use Illuminate\Database\Seeder;

class ExpenseSeeder extends Seeder
{
    public function run(): void
    {
        $expenses = [
            ['expense_category_id' => 1, 'amount' => 1500000, 'expense_date' => '2026-01-01', 'description' => null],
            ['expense_category_id' => 2, 'amount' => 150000,  'expense_date' => '2026-01-05', 'description' => null],
            ['expense_category_id' => 1, 'amount' => 1500000, 'expense_date' => '2026-02-01', 'description' => null],
            ['expense_category_id' => 2, 'amount' => 150000,  'expense_date' => '2026-02-05', 'description' => null],
            ['expense_category_id' => 3, 'amount' => 500000,  'expense_date' => '2026-02-15', 'description' => 'Perbaikan jalan depan blok A'],
            ['expense_category_id' => 1, 'amount' => 1500000, 'expense_date' => '2026-03-01', 'description' => null],
            ['expense_category_id' => 2, 'amount' => 150000,  'expense_date' => '2026-03-05', 'description' => null],
            ['expense_category_id' => 4, 'amount' => 750000,  'expense_date' => '2026-03-20', 'description' => 'Perbaikan selokan blok A belakang'],
        ];

        foreach ($expenses as $data) {
            Expense::create($data);
        }
    }
}
