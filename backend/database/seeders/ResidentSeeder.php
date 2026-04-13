<?php

namespace Database\Seeders;

use App\Models\Resident;
use Illuminate\Database\Seeder;

class ResidentSeeder extends Seeder
{
    public function run(): void
    {
        $permanentResidents = [
            ['full_name' => 'Budi Santoso', 'phone_number' => '081234567801', 'is_married' => true],
            ['full_name' => 'Siti Rahayu', 'phone_number' => '081234567802', 'is_married' => true],
            ['full_name' => 'Ahmad Fauzi', 'phone_number' => '081234567803', 'is_married' => true],
            ['full_name' => 'Dewi Lestari', 'phone_number' => '081234567804', 'is_married' => false],
            ['full_name' => 'Hendra Wijaya', 'phone_number' => '081234567805', 'is_married' => true],
            ['full_name' => 'Rina Susanti', 'phone_number' => '081234567806', 'is_married' => true],
            ['full_name' => 'Doni Prasetyo', 'phone_number' => '081234567807', 'is_married' => false],
            ['full_name' => 'Yuli Kartika', 'phone_number' => '081234567808', 'is_married' => true],
            ['full_name' => 'Eko Setiawan', 'phone_number' => '081234567809', 'is_married' => true],
            ['full_name' => 'Fitri Handayani', 'phone_number' => '081234567810', 'is_married' => false],
            ['full_name' => 'Agus Hermawan', 'phone_number' => '081234567811', 'is_married' => true],
            ['full_name' => 'Wati Ningrum', 'phone_number' => '081234567812', 'is_married' => true],
            ['full_name' => 'Rizky Pratama', 'phone_number' => '081234567813', 'is_married' => false],
            ['full_name' => 'Nurul Hidayah', 'phone_number' => '081234567814', 'is_married' => true],
            ['full_name' => 'Tono Budiman', 'phone_number' => '081234567815', 'is_married' => true],
        ];

        foreach ($permanentResidents as $data) {
            Resident::create([
                'full_name' => $data['full_name'],
                'id_card_image' => 'ktp/default.jpg',
                'status' => 'permanent',
                'phone_number' => $data['phone_number'],
                'is_married' => $data['is_married'],
            ]);
        }

        $contractResidents = [
            ['full_name' => 'Bagas Nugroho', 'phone_number' => '081234567816', 'is_married' => false],
            ['full_name' => 'Putri Anggraini', 'phone_number' => '081234567817', 'is_married' => false],
            ['full_name' => 'Wahyu Saputra', 'phone_number' => '081234567818', 'is_married' => true],
            ['full_name' => 'Mega Wulandari', 'phone_number' => '081234567819', 'is_married' => false],
            ['full_name' => 'Fajar Kurniawan', 'phone_number' => '081234567820', 'is_married' => true],
        ];

        foreach ($contractResidents as $data) {
            Resident::create([
                'full_name' => $data['full_name'],
                'id_card_image' => 'ktp/default.jpg',
                'status' => 'contract',
                'phone_number' => $data['phone_number'],
                'is_married' => $data['is_married'],
            ]);
        }
    }
}
