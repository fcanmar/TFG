<?php
namespace App\Http\Controllers;

use App\Models\PaisVisitado;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class MapaController extends Controller {
public function listar()
{
    return PaisVisitado::where(
        'id_usuario',
        Auth::id()
    )->get();
}

public function crear(Request $request)
{
    $existe = PaisVisitado::where(
        'id_usuario',
        Auth::id()
    )
    ->where(
        'pais',
        $request->pais
    )
    ->exists();

    if ($existe) {
        return response()->json([
            'mensaje' => 'Ya añadiste ese país'
        ], 400);
    }

    PaisVisitado::create([
        'id_usuario' => Auth::id(),
        'pais' => $request->pais
    ]);

    return response()->json([
        'mensaje' => 'País añadido correctamente'
    ]);
}

public function eliminar( int $id)
{
    $pais = PaisVisitado::findOrFail($id);

    $pais->delete();

    return response()->json([
        'mensaje' => 'País eliminado'
    ]);
}

}