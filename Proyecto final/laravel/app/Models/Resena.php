<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Resena extends Model
{
     protected $table = 'reseñas';

    public $timestamps = false;

    protected $fillable = [
        'usuario_id',
        'viaje_id',
        'puntuacion',
        'comentario',
        'fecha'
    ];

    public function usuario()
    {
        return $this->belongsTo(Usuario::class, 'usuario_id');
    }

    public function viaje()
    {
        return $this->belongsTo(Viaje::class, 'viaje_id');
    }
}
