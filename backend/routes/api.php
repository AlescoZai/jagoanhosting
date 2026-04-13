<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ExpenseCategoryController;
use App\Http\Controllers\ExpenseController;
use App\Http\Controllers\HouseController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\ResidentController;
use Illuminate\Support\Facades\Route;

Route::prefix('auth')->group(function () {
    Route::post('login', [AuthController::class, 'login']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::post('logout', [AuthController::class, 'logout']);
        Route::get('me', [AuthController::class, 'me']);
    });
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('residents/select', [ResidentController::class, 'select']);
    Route::apiResource('residents', ResidentController::class);

    Route::apiResource('houses', HouseController::class);
    Route::post('houses/{house}/residents', [HouseController::class, 'assignResident']);
    Route::patch('houses/{house}/residents/{houseResident}', [HouseController::class, 'endResidency']);
    Route::get('houses/{house}/history', [HouseController::class, 'history']);

    Route::apiResource('expense-categories', ExpenseCategoryController::class)->except(['show']);
    Route::apiResource('expenses', ExpenseController::class)->except(['show']);

    Route::get('dashboard/summary', [DashboardController::class, 'summary']);
    Route::get('dashboard/detail', [DashboardController::class, 'detail']);

    Route::post('payments/generate', [PaymentController::class, 'generate']);
    Route::post('payments/yearly-cleaning', [PaymentController::class, 'yearlyCleaningPayment']);
    Route::post('payments/{payment}/mark-paid', [PaymentController::class, 'markPaid']);
    Route::apiResource('payments', PaymentController::class)->only(['index', 'destroy']);
});
