# Manajemen Perumahan

Aplikasi web untuk mengelola data penghuni, rumah, iuran bulanan, dan pengeluaran operasional RT.

---

## Tech Stack

- Backend: Laravel 13, PHP 8.3, Sanctum
- Frontend: React + Vite, Tailwind CSS, shadcn/ui,Tanstack Query
- Database: MySQL

---

## Prepare

Pastikan sudah terinstall:

- PHP 8.3+
- Composer 2.x
- Node.js 22+
- MySQL (via Laragon atau yang lain)

---

## Instalasi

### 1. Backend

1. Masuk ke folder backend
2. Copy .env.example lalu ubah menjadi .env
3. Isi DB_DATABASE, DB_USERNAME, DB_PASSWORD
4. composer install
5. php artisan key:generate
6. php artisan migrate
7. php artisan db:seed
8. php artisan storage:link
9. php artisan serve

---

### 2. Frontend

1. Masuk ke folder frontend
2. Copy .env.example → .env
3. Pastikan VITE_API_URL=http://localhost:8000/api
4. npm install
5. npm run dev

---

## Akses di

Frontend: http://localhost:5173
Backend: http://localhost:8000

---

## Kredensial

Email: rt@admin.com
Password: password

---