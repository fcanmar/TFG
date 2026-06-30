<?php

namespace App\Http\Controllers;

use App\Models\Resena;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ResenaController extends Controller
{
    // Obtener últimas 5 reseñas de un viaje
    public function getByViaje(int $viajeId)
    {
        $resenas = Resena::with('usuario')
            ->where('viaje_id', $viajeId)
            ->orderBy('fecha', 'desc')
            ->take(5)
            ->get();

        return response()->json($resenas);
    }

    public function todas(int $viajeId)
{
    return Resena::with('usuario')
        ->where('viaje_id', $viajeId)
        ->orderBy('fecha', 'desc')
        ->get();
}

    // Crear reseña
    public function store(Request $request)
    {
        $request->validate([
            'viaje_id' => 'required|exists:viajes,id',
            'puntuacion' => 'required|integer|min:1|max:5',
            'comentario' => 'nullable|string|max:500'
        ]);

        $usuario = Auth::user();

        // Evitar duplicar reseña
        $existe = Resena::where('usuario_id', $usuario->id)
            ->where('viaje_id', $request->viaje_id)
            ->exists();

        if ($existe) {
            return response()->json([
                'mensaje' => 'Ya has escrito una reseña para este viaje'
            ], 400);
        }

        $resena = Resena::create([
            'usuario_id' => $usuario->id,
            'viaje_id' => $request->viaje_id,
            'puntuacion' => $request->puntuacion,
            'comentario' => $request->comentario,
            'fecha' => now()
        ]);

        return response()->json([
            'mensaje' => 'Reseña creada correctamente',
            'resena' => $resena
        ], 201);
    }

    public function ranking()
    {
        $ranking = Resena::selectRaw(
            'viaje_id,
         AVG(puntuacion) as media,
         COUNT(*) as total_resenas'
        )
            ->with('viaje')
            ->groupBy('viaje_id')
            ->orderByDesc('media')
            ->orderByDesc('total_resenas')
            ->take(10)
            ->get();

        return response()->json($ranking);
    }

    public function estadisticasViaje(int $id)
{
    $media = Resena::where('viaje_id', $id)->avg('puntuacion');

    $total = Resena::where('viaje_id', $id)->count();

    return response()->json([
        'media' => round($media ?? 0, 1),
        'total' => $total
    ]);
}

public function miResena(int $viajeId)
{
    $usuario = Auth::user();

    $resena = Resena::where(
        'usuario_id',
        $usuario->id
    )
    ->where(
        'viaje_id',
        $viajeId
    )
    ->first();

    return response()->json($resena);
}

public function update(
    Request $request,
    int $id
)
{
    $resena = Resena::findOrFail($id);

    $resena->update([
        'puntuacion' => $request->puntuacion,
        'comentario' => $request->comentario
    ]);

    return response()->json([
        'mensaje' => 'Reseña actualizada'
    ]);
}

public function destroy(int $id)
{
    $resena = Resena::findOrFail($id);

    $resena->delete();

    return response()->json([
        'mensaje' => 'Reseña eliminada'
    ]);
}


}
