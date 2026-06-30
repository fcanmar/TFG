<?php

namespace App\Http\Controllers;

use App\Models\Reserva;
use App\Models\SolicitudPersonalizada;
use App\Models\Usuario;
use App\Models\Viaje;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function usuarios()
{
    return Usuario::select(
        'id',
        'nombre',
        'email'
    )->get();
}

public function reservas()
{
    Reserva::join(
        'viajes',
        'reservas.viaje_id',
        '=',
        'viajes.id'
    )
    ->where(
        'viajes.fecha_fin',
        '<',
        now()->toDateString()
    )
    ->where(
        'reservas.estado',
        'confirmada'
    )
    ->update([
        'reservas.estado' => 'finalizada'
    ]);

    return Reserva::with([
        'usuario',
        'viaje'
    ])->get();
}

public function viajes()
{
    return Viaje::all();
}

public function crearViaje(Request $request)
{
    Viaje::create([
        'titulo' => $request->titulo,
        'descripcion' => $request->descripcion,
        'pais' => $request->pais,
        'precio' => $request->precio,
        'fecha_inicio' => $request->fecha_inicio,
        'fecha_fin' => $request->fecha_fin,
        'imagen' => $request->imagen,
        'plazas_disponibles' => $request->plazas_disponibles
    ]);

    return response()->json([
        'mensaje' => 'Viaje creado'
    ]);
}

public function editarViaje( Request $request,int $id)
{
    $viaje = Viaje::findOrFail($id);

    $viaje->update([
        'titulo' => $request->titulo,
        'descripcion' => $request->descripcion,
        'pais' => $request->pais,
        'precio' => $request->precio,
        'fecha_inicio' => $request->fecha_inicio,
        'fecha_fin' => $request->fecha_fin,
        'imagen' => $request->imagen,
        'plazas_disponibles' => $request->plazas_disponibles
    ]);

    return response()->json([
        'mensaje' => 'Viaje actualizado'
    ]);
}

public function eliminarViaje(int $id)
{
    Viaje::destroy($id);

    return response()->json([
        'mensaje' => 'Viaje eliminado'
    ]);
}

public function solicitudes()
{
    return SolicitudPersonalizada::with(
        'usuario'
    )->get();
}

public function aceptarSolicitud(int $id)
{
    $solicitud =
        SolicitudPersonalizada::findOrFail($id);

    $solicitud->estado = 'aceptada';

    $solicitud->save();

    return response()->json([
        'mensaje' => 'Solicitud aceptada'
    ]);
}

public function rechazarSolicitud(int $id)
{
    $solicitud =
        SolicitudPersonalizada::findOrFail($id);

    $solicitud->estado = 'rechazada';

    $solicitud->save();

    return response()->json([
        'mensaje' => 'Solicitud rechazada'
    ]);
}


public function eliminarSolicitud(int $id)
{
    SolicitudPersonalizada::destroy($id);

    return response()->json([
        'mensaje' => 'Solicitud eliminada'
    ]);
}



}
