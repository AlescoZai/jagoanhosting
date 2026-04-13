<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ExpenseResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'category' => new ExpenseCategoryResource($this->whenLoaded('category')),
            'description' => $this->description,
            'amount' => $this->amount,
            'expense_date' => $this->expense_date->toDateString(),
        ];
    }
}
