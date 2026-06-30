<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AcompananteReserva extends Model
{
     protected $table = 'acompanantes_reserva';

    public $timestamps = false;

    protected $fillable = [
        'reserva_id',
        'nombre',
        'email',
        'usuario_id'
    ];

        public function reserva()
    {
        return $this->belongsTo(Reserva::class, 'reserva_id');
    }
}
