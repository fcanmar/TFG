<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\MapaController;
use App\Http\Controllers\PerfilController;
use App\Http\Controllers\ResenaController;
use App\Http\Controllers\ReservaController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ViajeController;
use App\Http\Controllers\UsuarioController;


/*
| RUTAS PÚBLICAS (NO LOGIN)
*/

Route::get('/viajes', [ViajeController::class, 'index']);
Route::post('/usuarios/register', [UsuarioController::class, 'register']);
Route::post('/usuarios/login', [UsuarioController::class, 'login']);
Route::get('/ranking', [ResenaController::class, 'ranking']);



/*
| RUTAS PROTEGIDAS (USUARIO LOGUEADO)
*/

Route::middleware(['auth:sanctum'])->group(function () {

    Route::post('/usuarios/logout', [UsuarioController::class, 'logout']);
    Route::get('/viajes/{id}', [ViajeController::class, 'show']);
    Route::get('/viajes/{id}/resenas', [ResenaController::class, 'getByViaje']);
    Route::get('/viajes/{id}/resenas-todas', [ResenaController::class, 'todas']);
    Route::get('/mi-resena/{viajeId}',[ResenaController::class, 'miResena']);
    Route::put('/resenas/{id}',[ResenaController::class, 'update']);
    Route::delete('/resenas/{id}',[ResenaController::class, 'destroy']);
    Route::post('/resenas', [ResenaController::class, 'store']);
    Route::get('/estadisticas-viaje/{id}', [ResenaController::class, 'estadisticasViaje']);
    Route::post('/reservas', [ReservaController::class, 'store']);
    Route::get('/reservas/comprobar/{viajeId}', [ReservaController::class, 'comprobarReserva']);
    Route::put('/reservas/cancelar/{viajeId}', [ReservaController::class, 'cancelar']);
    Route::get('/paises', [MapaController::class, 'listar']);
    Route::post('/paises', [MapaController::class, 'crear']);
    Route::delete('/paises/{id}', [MapaController::class, 'eliminar']);
    Route::get('/perfil', [PerfilController::class, 'perfil']);
    Route::post('/solicitudes-personalizadas', [PerfilController::class, 'crearSolicitud']);
});

/*
| RUTAS SOLO ADMIN
*/

Route::middleware(['auth:sanctum', 'admin'])->group(function () {

    Route::get('/admin/usuarios', [AdminController::class, 'usuarios']);
    Route::get('/admin/reservas', [AdminController::class, 'reservas']);
    Route::get('/admin/viajes', [AdminController::class, 'viajes']);
    Route::post('/admin/viajes', [AdminController::class, 'crearViaje']);
    Route::put('/admin/viajes/{id}', [AdminController::class, 'editarViaje']);
    Route::delete('/admin/viajes/{id}', [AdminController::class, 'eliminarViaje']);
    Route::get('/admin/solicitudes', [AdminController::class, 'solicitudes']);
    Route::put('/admin/solicitudes/aceptar/{id}', [AdminController::class, 'aceptarSolicitud']);
    Route::put('/admin/solicitudes/rechazar/{id}', [AdminController::class, 'rechazarSolicitud']);
    Route::delete('/admin/solicitudes/{id}', [AdminController::class, 'eliminarSolicitud']);
});
