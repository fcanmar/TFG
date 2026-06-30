<?php

namespace App\Http\Controllers;

use App\Models\Viaje;
use Illuminate\Http\Request;

class ViajeController extends Controller
{
    // Listar todos los viajes (cualquiera)
    public function index(Request $request)
    {
        $query = Viaje::query();

        // FILTRO POR PAÍS
        if ($request->pais) {
            $query->where('pais', $request->pais);
        }

        // FILTRO POR FECHA
        if ($request->fecha) {
            $query->whereDate('fecha_inicio', '<=', $request->fecha)
                ->whereDate('fecha_fin', '>=', $request->fecha);
        }

        // FILTRO POR PRECIO
        if ($request->precio) {
            [$min, $max] = explode('-', $request->precio);
            $query->whereBetween('precio', [(int)$min, (int)$max]);
        }

        $viajes = $query->get();

       
        return response()->json($viajes);
    }

    public function show(int $id)
    {
        $viaje = Viaje::find($id);

        if (!$viaje) {
            return response()->json(['mensaje' => 'Viaje no encontrado'], 404);
        }

        return response()->json($viaje);
    }
}
