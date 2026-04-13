<?php

namespace App\Http\Controllers;

use App\Http\Requests\AssignResidentRequest;
use App\Http\Requests\StoreHouseRequest;
use App\Http\Requests\UpdateHouseRequest;
use App\Http\Resources\HouseResidentResource;
use App\Http\Resources\HouseResource;
use App\Models\House;
use App\Models\HouseResident;

class HouseController extends Controller
{
    public function index()
    {
        $houses = House::with('activeResidents.resident')->latest()->paginate(20);

        return HouseResource::collection($houses);
    }

    public function store(StoreHouseRequest $request)
    {
        $house = House::create($request->validated());

        return new HouseResource($house->load('activeResidents.resident'));
    }

    public function show(House $house)
    {
        return new HouseResource($house->load('activeResidents.resident'));
    }

    public function update(UpdateHouseRequest $request, House $house)
    {
        $house->update($request->validated());

        return new HouseResource($house->load('activeResidents.resident'));
    }

    public function destroy(House $house)
    {
        if ($house->activeResidents()->exists()) {
            return response()->json([
                'message' => 'Cannot delete house that is currently occupied.',
            ], 422);
        }

        $house->delete();

        return response()->json(['message' => 'House deleted successfully.']);
    }


    //cek penghuni rumah, penghuni yang sama tidak bisa ditambahkan jika masih aktif di rumah yang sama
    public function assignResident(AssignResidentRequest $request, House $house)
    {
        if ($house->activeResidents()->where('resident_id', $request->resident_id)->exists()) {
            return response()->json([
                'message' => 'Resident is already an active occupant of this house.',
            ], 422);
        }

        if ($request->is_head && $house->activeResidents()->where('is_head', true)->exists()) {
            return response()->json([
                'message' => 'House already has an active head resident. End the current head residency first.',
            ], 422);
        }

        $houseResident = HouseResident::create([
            'house_id' => $house->id,
            'resident_id' => $request->resident_id,
            'is_head' => $request->is_head,
            'start_date' => $request->start_date,
            'end_date' => null,
        ]);

        return new HouseResidentResource($houseResident->load('resident'));
    }

    public function endResidency(House $house, HouseResident $houseResident)
    {
        if ($houseResident->house_id !== $house->id) {
            return response()->json(['message' => 'Not found.'], 404);
        }

        if ($houseResident->end_date !== null) {
            return response()->json([
                'message' => 'Residency has already been ended.',
            ], 422);
        }

        $houseResident->update(['end_date' => now()->toDateString()]);

        return new HouseResidentResource($houseResident->load('resident'));
    }

    public function history(House $house)
    {
        $history = $house->houseResidents()->with('resident')->latest()->paginate(15);

        return HouseResidentResource::collection($history);
    }
}
