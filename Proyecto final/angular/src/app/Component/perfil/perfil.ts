import { Component, OnInit, signal } from '@angular/core';
import { PerfilService } from '../../Services/perfilService';

@Component({
  selector: 'app-perfil',
  standalone: false,
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export class Perfil  implements OnInit{
constructor(private perfilService: PerfilService) {}

  usuario = signal<any>(null);
  reservas = signal<any[]>([]);

  destino = '';
  presupuesto = 0;
  fechaEstimada = '';
  descripcion = '';

  mensajeExito = signal('');
  loading = signal(false);

  ngOnInit() {
    this.cargarPerfil();
  }

  cargarPerfil() {

    this.loading.set(true);

    this.perfilService.obtenerPerfil().subscribe({
      next: (data: any) => {

        this.usuario.set(data.usuario);
        this.reservas.set(data.reservas);

        this.loading.set(false);
      },

      error: () => {
        this.loading.set(false);
      }
    });
  }

  crearSolicitud() {

    this.mensajeExito.set('');

    this.perfilService.crearSolicitud({
      destino_deseado: this.destino,
      presupuesto: this.presupuesto,
      fecha_estimada: this.fechaEstimada,
      descripcion: this.descripcion
    })
    .subscribe({

      next: () => {

        this.mensajeExito.set(
          'Solicitud realizada correctamente'
        );

        this.destino = '';
        this.presupuesto = 0;
        this.fechaEstimada = '';
        this.descripcion = '';
      }
    });
  }
}
