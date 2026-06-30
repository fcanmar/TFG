<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Reserva extends Model
{
       protected $table = 'reservas';

    public $timestamps = false;

    protected $fillable = [
        'usuario_id',
        'viaje_id',
        'fecha_reserva',
        'numero_personas',
        'estado'
    ];

    public function usuario()
    {
        return $this->belongsTo(Usuario::class, 'usuario_id');
    }

    public function viaje()
    {
        return $this->belongsTo(Viaje::class, 'viaje_id');
    }

    public function acompanantes()
    {
        return $this->hasMany(AcompananteReserva::class, 'reserva_id');
    }
}
