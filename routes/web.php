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

// Rutas de categorías (ej: /categoria/todos)
Route::get('/categoria/{category}', [CategoryController::class, 'show'])->name('categoria.show');

Route::get('/carrito', function () {
    return Inertia::render('Carrito');
})->name('cart');

Route::get('/checkout', function () {
    return Inertia::render('Checkout');
})->name('checkout');

// Página del panel de administrador
Route::get('/admin', function () {
    return Inertia::render('Admin/Home_Admin');
})->middleware(['auth'])->name('admin.home');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::fallback(function () {
    return Inertia::render('ErrorPage', [
        'errorCode' => 404, 
    ])
    ->toResponse(request())->setStatusCode(404); 
})->name('404');

Route::get('/contactanos', function () {
    return Inertia::render('Contactanos'); 
})->name('contactanos');



require __DIR__.'/auth.php';

// Página de selección de producto (Inertia page)
Route::get('/seleccion_de_producto', function () {
    return Inertia::render('Seleccion_de_producto');
})->name('seleccion.de.producto');

// Páginas legales y estáticas usadas por el menú
Route::get('/terminos-y-condiciones', function () {
    return Inertia::render('terminos');
})->name('terminos');

Route::get('/aviso-de-privacidad', function () {
    return Inertia::render('aviso');
})->name('aviso');

Route::get('/envios-y-devoluciones', function () {
    return Inertia::render('envios');
})->name('envios');
