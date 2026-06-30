<?php

namespace App\Http\Controllers;

use App\Models\AcompananteReserva;
use App\Models\Reserva;
use App\Models\SolicitudPersonalizada;
use Illuminate\Http\Request;

class PerfilController extends Controller
{

public function perfil(Request $request)
{
    $usuario = $request->user();

    $reservasPropias = Reserva::join('viajes', 'reservas.viaje_id', '=', 'viajes.id')
        ->where('reservas.usuario_id', $usuario->id)
        ->where('reservas.estado', 'confirmada')
        ->where('viajes.fecha_fin', '>=', now()->toDateString())
        ->select(
            'reservas.id',
            'viajes.titulo',
            'viajes.pais',
            'viajes.precio',
            'viajes.fecha_inicio',
            'viajes.fecha_fin'
        );

    $reservasAcompanante = AcompananteReserva::join(
            'reservas',
            'acompanantes_reserva.reserva_id',
            '=',
            'reservas.id'
        )
        ->join('viajes', 'reservas.viaje_id', '=', 'viajes.id')
        ->where('acompanantes_reserva.email', $usuario->email)
        ->where('reservas.estado', 'confirmada')
        ->where('viajes.fecha_fin', '>=', now()->toDateString())
        ->select(
            'reservas.id',
            'viajes.titulo',
            'viajes.pais',
            'viajes.precio',
            'viajes.fecha_inicio',
            'viajes.fecha_fin'
        );

    $reservas = $reservasPropias
        ->union($reservasAcompanante)
        ->get();

    return response()->json([
        'usuario' => [
            'nombre' => $usuario->nombre,
            'email' => $usuario->email,
        ],
        'reservas' => $reservas,
    ]);
}

public function crearSolicitud(Request $request)
{
    $request->validate([
        'destino_deseado' => 'required',
        'presupuesto' => 'required|numeric',
        'fecha_estimada' => 'required|date',
        'descripcion' => 'required'
    ]);

    SolicitudPersonalizada::create([
        'usuario_id' => $request->user()->id,
        'destino_deseado' => $request->destino_deseado,
        'presupuesto' => $request->presupuesto,
        'fecha_estimada' => $request->fecha_estimada,
        'descripcion' => $request->descripcion,
        'estado' => 'en progreso'
    ]);

    return response()->json([
        'mensaje' => 'Solicitud enviada correctamente'
    ]);
}


    
}