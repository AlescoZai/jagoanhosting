<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class ResidentResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'full_name' => $this->full_name,
            'id_card_image' => $this->id_card_image ? Storage::disk('public')->url($this->id_card_image) : null,
            'status' => $this->status,
            'phone_number' => $this->phone_number,
            'is_married' => $this->is_married,
            'created_at' => $this->created_at,
        ];
    }
}
