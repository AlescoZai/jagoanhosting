<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreResidentRequest;
use App\Http\Requests\UpdateResidentRequest;
use App\Http\Resources\ResidentResource;
use App\Models\Resident;
use Illuminate\Support\Facades\Storage;

class ResidentController extends Controller
{
    public function index()
    {
        $residents = Resident::latest()->paginate(15);

        return ResidentResource::collection($residents);
    }

    public function select()
    {
        $residents = Resident::orderBy('full_name')->get(['id', 'full_name']);

        return response()->json(['data' => $residents]);
    }

    public function store(StoreResidentRequest $request)
    {
        $path = $request->file('id_card_image')->store('ktp', 'public');

        $resident = Resident::create([
            'full_name' => $request->full_name,
            'id_card_image' => $path,
            'status' => $request->status,
            'phone_number' => $request->phone_number,
            'is_married' => $request->is_married,
        ]);

        return new ResidentResource($resident);
    }

    public function show(Resident $resident)
    {
        return new ResidentResource($resident);
    }

    public function update(UpdateResidentRequest $request, Resident $resident)
    {
        $data = $request->only(['full_name', 'status', 'phone_number', 'is_married']);

        //urutann itu simpan imgae baru update DB lalu hapus image lama
        if ($request->hasFile('id_card_image')) {
            $newPath = $request->file('id_card_image')->store('ktp', 'public');
            $oldPath = $resident->id_card_image;

            $data['id_card_image'] = $newPath;
            $resident->update($data);

            Storage::disk('public')->delete($oldPath);

            return new ResidentResource($resident);
        }

        $resident->update($data);

        return new ResidentResource($resident);
    }

    public function destroy(Resident $resident)
    {
        //penghuni tidak boleh dihapus kalau masih aktif di rumah
        if ($resident->houseResidents()->whereNull('end_date')->exists()) {
            return response()->json([
                'message' => 'Cannot delete resident that is currently occupying a house.',
            ], 422);
        }

        $resident->delete();

        return response()->json(['message' => 'Resident deleted successfully.']);
    }
}
