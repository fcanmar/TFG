import { Component, OnInit, signal } from '@angular/core';
import { ViajesService } from '../../Services/viajesService';
import { ActivatedRoute } from '@angular/router';
import { ResenasService } from '../../Services/resenasService';
import { ReservasService } from '../../Services/reservasService';

@Component({
  selector: 'app-viaje-detalle',
  standalone: false,
  templateUrl: './viaje-detalle.html',
  styleUrl: './viaje-detalle.css',
})
export class ViajeDetalle implements OnInit {
  viaje = signal<any>(null);
  estadisticas = signal<any>(null);
  loading = signal<boolean>(true);
  resenas = signal<any[]>([]);
  nuevaResena = {
    puntuacion: 0,
    comentario: '',
  };
  mensajeError = signal<string>('');
  mensajeExito = signal<string>('');
  mensajeReservaExito = signal<string>('');
  mensajeReservaError = signal<string>('');
  mostrarFormulario = signal(false);
  estadoReserva = signal<string | null>(null);
  numeroPersonas = 1;
  acompanantes: any[] = [];
  estadoReservaCargado = signal(false);

  constructor(
    private route: ActivatedRoute,
    private viajesService: ViajesService,
    private resenasService: ResenasService,
    private reservasService: ReservasService,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.viajesService.getViajeById(Number(id)).subscribe({
        next: (data) => {
          this.comprobarReserva(Number(id));
          this.viaje.set(data);
          this.cargarResenas(Number(id));
          this.cargarEstadisticas(Number(id));
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);

          const mensaje = err?.error?.mensaje ?? 'Error al cargar el viaje';

          alert(mensaje);
        },
      });
    }
  }

  cargarResenas(viajeId: number) {
    this.resenasService.getResenasByViaje(viajeId).subscribe({
      next: (data) => {
        this.resenas.set(data);
      },
    });
  }


  crearResena() {
    this.mensajeError.set('');
    this.mensajeExito.set('');

    const viaje = this.viaje();

    if (!viaje) return;

    const data = {
      viaje_id: viaje.id,
      puntuacion: this.nuevaResena.puntuacion,
      comentario: this.nuevaResena.comentario,
    };

    this.resenasService.crearResena(data).subscribe({
      next: () => {

        this.cargarResenas(viaje.id);

        this.mensajeExito.set('Reseña publicada correctamente');
      },

      error: (err) => {
        this.mensajeError.set(err.error.mensaje);
      },
    });
  }

  cargarEstadisticas(viajeId: number) {
    this.resenasService.getEstadisticasViaje(viajeId).subscribe({
      next: (data) => {
        this.estadisticas.set(data);
      },
    });
  }

  comprobarReserva(viajeId: number) {
    this.estadoReservaCargado.set(false);

    this.reservasService.comprobarReserva(viajeId).subscribe({
      next: (resp: any) => {
        this.estadoReserva.set(resp.estado);

        this.estadoReservaCargado.set(true);
      },
    });
  }
  actualizarAcompanantes() {
    const cantidad = this.numeroPersonas - 1;

    this.acompanantes = Array.from({ length: cantidad }, () => ({
      nombre: '',
      email: '',
    }));
  }
  reservar() {
    this.mensajeReservaError.set('');
    this.mensajeReservaExito.set('');

    const viaje = this.viaje();

    if (!viaje) return;

    if (this.numeroPersonas > 1) {
      const incompletos = this.acompanantes.some((a) => !a.nombre || !a.email ||
    !a.email.includes('@') || !a.email.includes('.'));

      if (incompletos) {
        this.mensajeReservaError.set('Debes rellenar todos los acompañantes y tener un email valido');

        return;
      }
    }

    this.reservasService
      .crearReserva({
        viaje_id: viaje.id,
        numero_personas: this.numeroPersonas,
        acompanantes: this.acompanantes,
      })
      .subscribe({
        next: () => {
          this.estadoReserva.set('confirmada');
          this.mostrarFormulario.set(false);

          this.mensajeReservaExito.set('Reserva creada correctamente');
        },

        error: (err) => {
          this.mensajeReservaError.set(err.error.mensaje);
        },
      });
  }

  cancelarReserva() {
    this.mensajeReservaError.set('');
    this.mensajeReservaExito.set('');

    const viaje = this.viaje();

    if (!viaje) return;

    this.reservasService.cancelarReserva(viaje.id).subscribe({
      next: () => {
        this.estadoReserva.set('cancelada');

        this.mensajeReservaExito.set('Reserva cancelada correctamente');
      },

      error: (err) => {
        this.mensajeReservaError.set(err.error.mensaje);
      },
    });
  }

  limitarPersonas(max: number) {

  if (this.numeroPersonas > max) {
    this.numeroPersonas = max;
  }

  if (this.numeroPersonas < 1) {
    this.numeroPersonas = 1;
  }
  
}


}
