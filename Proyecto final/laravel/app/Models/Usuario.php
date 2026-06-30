<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;

class Usuario extends Authenticatable
{
    use HasApiTokens;

    protected $table = 'usuarios';

    public $timestamps = false;

    protected $fillable = [
        'nombre',
        'email',
        'password',
        'rol'
    ];

    protected $hidden = [
        'password'
    ];


    public function reservas()
    {
        return $this->hasMany(Reserva::class, 'usuario_id');
    }

    public function reseñas()
    {
        return $this->hasMany(Resena::class, 'usuario_id');
    }

    public function solicitudes()
    {
        return $this->hasMany(SolicitudPersonalizada::class, 'usuario_id');
    }

    public function paisesVisitados()
    {
        return $this->hasMany(PaisVisitado::class, 'id_usuario');
    }
}
