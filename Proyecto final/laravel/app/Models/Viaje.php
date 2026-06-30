<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Viaje extends Model
{
     protected $table = 'viajes';

    public $timestamps = false;

    protected $fillable = [
        'titulo',
        'descripcion',
        'pais',
        'precio',
        'fecha_inicio',
        'fecha_fin',
        'imagen',
        'plazas_disponibles',
    ];

    public function reservas()
    {
        return $this->hasMany(Reserva::class, 'viaje_id');
    }

    public function reseñas()
    {
        return $this->hasMany(Resena::class, 'viaje_id');
    }
}
