<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class HouseResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $activeResidents = $this->activeResidents;

        return [
            'id' => $this->id,
            'house_number' => $this->house_number,
            'address' => $this->address,
            'is_occupied' => $activeResidents->isNotEmpty(),
            'active_residents' => HouseResidentResource::collection(
                $this->whenLoaded('activeResidents')
            ),
            'created_at' => $this->created_at,
        ];
    }
}
