<?php

namespace App\Http\Controllers;

use App\Models\Expense;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function summary(Request $request)
    {
        $request->validate([
            'year' => ['required', 'integer', 'min:2020'],
        ]);

        $year = $request->year;

        $incomeByMonth = Payment::select(
                DB::raw('period_month as month'),
                DB::raw('SUM(amount) as total')
            )
            ->where('period_year', $year)
            ->whereNotNull('paid_at')
            ->groupBy('period_month')
            ->pluck('total', 'month');

        $expenseByMonth = Expense::select(
                DB::raw('MONTH(expense_date) as month'),
                DB::raw('SUM(amount) as total')
            )
            ->whereYear('expense_date', $year)
            ->groupBy('month')
            ->pluck('total', 'month');

        //perulangan untuk generate 12 bulan
        $months = [];
        for ($m = 1; $m <= 12; $m++) {
            $income = (float) ($incomeByMonth[$m] ?? 0);
            $expense = (float) ($expenseByMonth[$m] ?? 0);
            $months[] = [
                'month' => $m,
                'income' => $income,
                'expense' => $expense,
                'balance' => $income - $expense,
            ];
        }

        $totalIncome = array_sum(array_column($months, 'income'));
        $totalExpense = array_sum(array_column($months, 'expense'));

        return response()->json([
            'data' => [
                'year' => $year,
                'months' => $months,
                'total_income' => $totalIncome,
                'total_expense' => $totalExpense,
                'total_balance' => $totalIncome - $totalExpense,
            ],
        ]);
    }

    public function detail(Request $request)
    {
        $request->validate([
            'month' => ['required', 'integer', 'between:1,12'],
            'year' => ['required', 'integer', 'min:2020'],
        ]);

        $month = $request->month;
        $year = $request->year;

        $payments = Payment::with(['house', 'resident'])
            ->where('period_month', $month)
            ->where('period_year', $year)
            ->whereNotNull('paid_at')
            ->get();

        $expenses = Expense::with('category')
            ->whereMonth('expense_date', $month)
            ->whereYear('expense_date', $year)
            ->get();

        $incomeItems = $payments->map(fn($p) => [
            'id' => $p->id,
            'house_number' => $p->house->house_number,
            'resident_name' => $p->resident->full_name,
            'type' => $p->type,
            'amount' => (float) $p->amount,
            'paid_at' => $p->paid_at,
        ]);

        $expenseItems = $expenses->map(fn($e) => [
            'id' => $e->id,
            'category' => $e->category->name,
            'description' => $e->description,
            'amount' => (float) $e->amount,
            'expense_date' => $e->expense_date->toDateString(),
        ]);

        return response()->json([
            'data' => [
                'month' => $month,
                'year' => $year,
                'income' => [
                    'total' => $incomeItems->sum('amount'),
                    'items' => $incomeItems,
                ],
                'expense' => [
                    'total' => $expenseItems->sum('amount'),
                    'items' => $expenseItems,
                ],
            ],
        ]);
    }
}
