<?php

namespace App\Http\Controllers;

use App\Models\AcompananteReserva;
use App\Models\Reserva;
use App\Models\Usuario;
use App\Models\Viaje;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ReservaController extends Controller
{
public function store(Request $request)
{
    $request->validate([
        'viaje_id' => 'required|exists:viajes,id',
        'numero_personas' => 'required|integer|min:1'
    ]);

    // VALIDACIÓN ACOMPAÑANTES
    if ($request->numero_personas > 1) {

        if (
            !isset($request->acompanantes)
            || count($request->acompanantes) !== ($request->numero_personas - 1)
        ) {
            return response()->json([
                'mensaje' => 'Debes rellenar todos los acompañantes'
            ], 400);
        }

        foreach ($request->acompanantes as $acompanante) {

            if (
                empty($acompanante['nombre'])
                || empty($acompanante['email'])
            ) {
                return response()->json([
                    'mensaje' => 'Todos los acompañantes deben tener nombre y email'
                ], 400);
            }
        }
    }


$viaje = Viaje::findOrFail($request->viaje_id);

if ($request->numero_personas > $viaje->plazas_disponibles) {

    return response()->json([
        'mensaje' => 'No hay suficientes plazas disponibles'
    ], 400);
}

    $usuario = Auth::user();

    $reservaActiva = Reserva::where('usuario_id', $usuario->id)
        ->where('viaje_id', $request->viaje_id)
        ->where('estado', 'confirmada')
        ->first();

    if ($reservaActiva) {
        return response()->json([
            'mensaje' => 'Ya tienes una reserva para este viaje'
        ], 400);
    }

    $reserva = Reserva::create([
        'usuario_id' => $usuario->id,
        'viaje_id' => $request->viaje_id,
        'numero_personas' => $request->numero_personas,
        'fecha_reserva' => now(),
        'estado' => 'confirmada'
    ]);

    $viaje->plazas_disponibles -= $request->numero_personas;
$viaje->save();

foreach ($request->acompanantes ?? [] as $acompanante) {


        $usuarioRegistrado = Usuario::where(
            'email',
            $acompanante['email']
        )->first();

        AcompananteReserva::create([
            'reserva_id' => $reserva->id,
            'nombre' => $acompanante['nombre'],
            'email' => $acompanante['email'],
            'usuario_id' => $usuarioRegistrado?->id
        ]);
    }

    return response()->json([
        'mensaje' => 'Reserva creada correctamente'
    ], 201);


}


    public function comprobarReserva(int $viajeId)
    {
        $usuario = Auth::user();

        $reserva = Reserva::where('usuario_id', $usuario->id)
            ->where('viaje_id', $viajeId)
            ->latest('id')
            ->first();

        return response()->json([
            'estado' => $reserva?->estado
        ]);
    }

    public function cancelar(int $viajeId)
    {
        $usuario = Auth::user();

        $reserva = Reserva::where('usuario_id', $usuario->id)
            ->where('viaje_id', $viajeId)
            ->where('estado', 'confirmada')
            ->first();

        if (!$reserva) {
            return response()->json([
                'mensaje' => 'No existe una reserva activa'
            ], 404);
        }
$viaje = Viaje::findOrFail($viajeId);

$viaje->plazas_disponibles += $reserva->numero_personas;

$viaje->save();
        $reserva->estado = 'cancelada';
        $reserva->save();

        return response()->json([
            'mensaje' => 'Reserva cancelada correctamente'
        ]);
    }

}