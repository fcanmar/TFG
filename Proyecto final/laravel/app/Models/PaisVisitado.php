<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PaisVisitado extends Model
{
        protected $table = 'paises_visitados';

    public $timestamps = false;

    protected $fillable = [
        'id_usuario',
        'pais'
    ];

    public function usuario()
    {
        return $this->belongsTo(Usuario::class, 'id_usuario');
    }
}
