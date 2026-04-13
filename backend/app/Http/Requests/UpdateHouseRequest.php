<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateHouseRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'house_number' => ['sometimes', 'string', 'max:50', 'unique:houses,house_number,' . $this->route('house')->id],
            'address' => ['sometimes', 'string'],
        ];
    }
}
