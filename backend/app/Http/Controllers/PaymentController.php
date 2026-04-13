<?php

namespace App\Http\Controllers;

use App\Http\Requests\GeneratePaymentRequest;
use App\Http\Resources\PaymentResource;
use App\Models\HouseResident;
use App\Models\Payment;
use Illuminate\Http\Request;

class PaymentController extends Controller
{
    public function index(Request $request)
    {
        $payments = Payment::with(['house', 'resident'])
            ->when($request->filled('year'), fn($q) => $q->where('period_year', $request->year))
            ->when($request->filled('month'), fn($q) => $q->where('period_month', $request->month))
            ->when($request->status === 'paid', fn($q) => $q->whereNotNull('paid_at'))
            ->when($request->status === 'unpaid', fn($q) => $q->whereNull('paid_at'))
            ->when($request->filled('house_id'), fn($q) => $q->where('house_id', $request->house_id))
            ->orderBy('period_year')
            ->orderBy('period_month')
            ->orderBy('house_id')
            ->paginate(20);

        return PaymentResource::collection($payments);
    }

    //cegah race condition menggunakan firstOrCreate
    public function generate(GeneratePaymentRequest $request)
    {
        $headResidents = HouseResident::whereNull('end_date')
            ->where('is_head', true)
            ->get();

        $generated = 0;
        $skipped = 0;

        foreach ($headResidents as $hr) {
            foreach ([['security', 100000], ['cleaning', 15000]] as [$type, $amount]) {
                $payment = Payment::firstOrCreate(
                    [
                        'house_id' => $hr->house_id,
                        'type' => $type,
                        'period_month' => $request->month,
                        'period_year' => $request->year,
                    ],
                    [
                        'resident_id' => $hr->resident_id,
                        'amount' => $amount,
                        'paid_at' => null,
                    ]
                );

                $payment->wasRecentlyCreated ? $generated++ : $skipped++;
            }
        }

        return response()->json([
            'message' => "Generated {$generated} payments, skipped {$skipped} existing.",
            'generated' => $generated,
            'skipped' => $skipped,
        ]);
    }

    public function markPaid(Payment $payment)
    {
        if ($payment->paid_at !== null) {
            return response()->json(['message' => 'Payment is already marked as paid.'], 422);
        }

        $payment->update(['paid_at' => now()]);

        return new PaymentResource($payment->load(['house', 'resident']));
    }

    public function yearlyCleaningPayment(Request $request)
    {
        $request->validate([
            'house_id' => ['required', 'exists:houses,id'],
        ]);

        $year = now()->year;

        $headResident = HouseResident::where('house_id', $request->house_id)
            ->where('is_head', true)
            ->whereNull('end_date')
            ->first();

        if (!$headResident) {
            return response()->json([
                'message' => 'No active head resident found for this house.',
            ], 422);
        }

        $paid = 0;

        for ($month = 1; $month <= 12; $month++) {
            $payment = Payment::firstOrCreate(
                [
                    'house_id' => $request->house_id,
                    'type' => 'cleaning',
                    'period_month' => $month,
                    'period_year' => $year,
                ],
                [
                    'resident_id' => $headResident->resident_id,
                    'amount' => 15000,
                ]
            );

            if ($payment->paid_at === null) {
                $payment->update(['paid_at' => now()]);
                $paid++;
            }
        }

        return response()->json([
            'message' => "Marked {$paid} cleaning payments as paid for year {$year}.",
            'paid' => $paid,
        ]);
    }

    public function destroy(Payment $payment)
    {
        $payment->delete();

        return response()->json(['message' => 'Payment deleted successfully.']);
    }
}
