<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

#[Fillable(['house_number', 'address'])]
class House extends Model
{
    use HasFactory, SoftDeletes;

    public function houseResidents()
    {
        return $this->hasMany(HouseResident::class);
    }

    public function activeResidents()
    {
        return $this->hasMany(HouseResident::class)->whereNull('end_date');
    }

    public function payments()
    {
        return $this->hasMany(Payment::class);
    }
}
