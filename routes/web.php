<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\CategoryController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::get('/carrito', function () {
    return Inertia::render('Carrito');
})->name('cart');

Route::get('/checkout', function () {
    return Inertia::render('Checkout');
})->name('checkout');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::get('/aviso-de-privacidad', function () {
    return Inertia::render('aviso'); 
})->name('legal.aviso');

Route::get('/envios-y-devoluciones', function () {
    return Inertia::render('envios'); 
})->name('legal.envios');

Route::get('/terminos-y-condiciones', function () {
    return Inertia::render('terminos'); 
})->name('legal.terminos');

Route::get('/categoria/{category}', [CategoryController::class, 'show'])->name('category');


require __DIR__.'/auth.php';
