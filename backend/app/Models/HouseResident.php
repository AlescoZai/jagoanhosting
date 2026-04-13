<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['house_id', 'resident_id', 'is_head', 'start_date', 'end_date'])]
class HouseResident extends Model
{
    use HasFactory;

    protected function casts(): array
    {
        return [
            'is_head' => 'boolean',
            'start_date' => 'date',
            'end_date' => 'date',
        ];
    }

    public function house()
    {
        return $this->belongsTo(House::class);
    }

    public function resident()
    {
        return $this->belongsTo(Resident::class);
    }
}
