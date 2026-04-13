<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PaymentResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'house' => [
                'id' => $this->house->id,
                'house_number' => $this->house->house_number,
            ],
            'resident' => [
                'id' => $this->resident->id,
                'full_name' => $this->resident->full_name,
            ],
            'type' => $this->type,
            'amount' => $this->amount,
            'period_month' => $this->period_month,
            'period_year' => $this->period_year,
            'is_paid' => $this->paid_at !== null,
            'paid_at' => $this->paid_at,
        ];
    }
}
