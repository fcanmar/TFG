<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SolicitudPersonalizada extends Model
{
        protected $table = 'solicitudes_personalizadas';
    
        public $timestamps = false;
    
      protected $fillable = [
        'usuario_id',
        'destino_deseado',
        'presupuesto',
        'fecha_estimada',
        'descripcion',
        'estado'
    ];
    
        public function usuario()
        {
            return $this->belongsTo(Usuario::class, 'usuario_id');
        }
}
