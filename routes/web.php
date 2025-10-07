<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\CarController;

Route::get('/', function () {
    return Inertia::render('CarList');
})->name('home');

// Resource route cho Car
Route::resource('cars', CarController::class);
