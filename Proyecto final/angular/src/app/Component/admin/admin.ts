import { Component, OnInit, signal } from '@angular/core';
import { adminService } from '../../Services/adminService';

@Component({
  selector: 'app-admin',
  standalone: false,
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin implements OnInit {
  constructor(private adminService: adminService) {}

 usuarios = signal<any[]>([]);
 reservas = signal<any[]>([]);
viajes = signal<any[]>([]);
solicitudes = signal<any[]>([]);

  mensajeExito = signal('');
  mensajeError = signal('');
  loading = signal(false);

  viaje = {
    titulo: '',
    pais: '',
    precio: 0,
    fecha_inicio: '',
    fecha_fin: '',
    imagen: '',
    descripcion: '',
    plazas_disponibles: 0,
  };

  editandoId: number | null = null;

  ngOnInit() {
    this.cargarTodo();
  }

  cargarTodo() {

    this.loading.set(true);

    this.adminService.usuarios().subscribe((data: any) => {
      this.usuarios.set(data);
    });

    this.adminService.reservas().subscribe((data: any) => {
      this.reservas.set(data);
    });

    this.adminService.viajes().subscribe((data: any) => {
      this.viajes.set(data);
    });

    this.adminService.solicitudes().subscribe({
      next: (data: any) => {

        this.solicitudes.set(data);

        this.loading.set(false);
      },

      error: () => {

        this.mensajeError.set(
          'Error cargando datos'
        );

        this.loading.set(false);
      }
    });
  }

  crearViaje() {

    this.mensajeExito.set('');
    this.mensajeError.set('');

    this.loading.set(true);

    this.adminService.crearViaje(this.viaje)
      .subscribe({

        next: () => {

          this.mensajeExito.set(
            'Viaje creado correctamente'
          );

          this.resetFormulario();

          this.cargarTodo();
        },

        error: () => {

          this.mensajeError.set(
            'Error al crear viaje'
          );

          this.loading.set(false);
        }
      });
  }

  editarViaje(viaje: any) {

    this.editandoId = viaje.id;

    this.viaje = {
      titulo: viaje.titulo,
      descripcion: viaje.descripcion,
      pais: viaje.pais,
      precio: viaje.precio,
      fecha_inicio: viaje.fecha_inicio,
      fecha_fin: viaje.fecha_fin,
      imagen: viaje.imagen,
      plazas_disponibles: viaje.plazas_disponibles,
    };
  }

  guardarEdicion() {

    if (!this.editandoId) return;

    this.mensajeExito.set('');
    this.mensajeError.set('');

    this.loading.set(true);

    this.adminService.editarViaje(
      this.editandoId,
      this.viaje
    )
    .subscribe({

      next: () => {

        this.mensajeExito.set(
          'Viaje actualizado correctamente'
        );

        this.resetFormulario();

        this.cargarTodo();
      },

      error: () => {

        this.mensajeError.set(
          'Error actualizando viaje'
        );

        this.loading.set(false);
      }
    });
  }

  eliminarViaje(id: number) {

    if (!confirm('¿Eliminar viaje?')) return;

    this.mensajeExito.set('');
    this.mensajeError.set('');

    this.loading.set(true);

    this.adminService.eliminarViaje(id)
      .subscribe({

        next: () => {

          this.mensajeExito.set(
            'Viaje eliminado correctamente'
          );

          this.cargarTodo();
        },

        error: () => {

          this.mensajeError.set(
            'No se puede eliminar un viaje que tiene reservas o reseñas asociadas'

          );

          this.loading.set(false);
        }
      });
  }

  aceptarSolicitud(id: number) {

    this.mensajeExito.set('');
    this.mensajeError.set('');

    this.loading.set(true);

    this.adminService.aceptarSolicitud(id)
      .subscribe({

        next: () => {

          this.mensajeExito.set(
            'Solicitud aceptada'
          );

          this.cargarTodo();
        },

        error: () => {

          this.mensajeError.set(
            'Error aceptando solicitud'
          );

          this.loading.set(false);
        }
      });
  }

  rechazarSolicitud(id: number) {

    this.mensajeExito.set('');
    this.mensajeError.set('');

    this.loading.set(true);

    this.adminService.rechazarSolicitud(id)
      .subscribe({

        next: () => {

          this.mensajeExito.set(
            'Solicitud rechazada'
          );

          this.cargarTodo();
        },

        error: () => {

          this.mensajeError.set(
            'Error rechazando solicitud'
          );

          this.loading.set(false);
        }
      });
  }

  eliminarSolicitud(id: number) {

    if (!confirm('¿Eliminar solicitud?')) return;

    this.mensajeExito.set('');
    this.mensajeError.set('');

    this.loading.set(true);

    this.adminService.eliminarSolicitud(id)
      .subscribe({

        next: () => {

          this.mensajeExito.set(
            'Solicitud eliminada'
          );

          this.cargarTodo();
        },

        error: () => {

          this.mensajeError.set(
            'Error eliminando solicitud'
          );

          this.loading.set(false);
        }
      });
  }

  resetFormulario() {

    this.editandoId = null;

    this.viaje = {
      titulo: '',
      descripcion: '',
      pais: '',
      precio: 0,
      fecha_inicio: '',
      fecha_fin: '',
      imagen: '',
      plazas_disponibles: 0,
    };
  }
}
