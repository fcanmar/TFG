import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ResenasService } from '../../Services/resenasService';

@Component({
  selector: 'app-resenas',
  standalone: false,
  templateUrl: './resenas.html',
  styleUrl: './resenas.css',
})
export class Resenas implements OnInit {
  resenas = signal<any[]>([]);
  loading = signal(true);
  miResena = signal<any>(null);
  modoEdicion = signal(false);
  nuevaResena = {
    puntuacion: 0,
    comentario: '',
  };
  mensajeError = signal<string>('');
  mensajeExito = signal<string>('');

  constructor(
    private route: ActivatedRoute,
    private resenasService: ResenasService,
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.resenasService.getTodasResenas(id).subscribe({
      next: (data: any) => {
        this.resenas.set(data);

        this.loading.set(false);
        this.resenasService.miResena(id).subscribe({
          next: (data) => {
            this.miResena.set(data);
          },
        });
      },

      error: () => {
        this.loading.set(false);
      },
    });
  }

  editar() {
    const r = this.miResena();

    if (!r) return;

    this.nuevaResena = {
      puntuacion: r.puntuacion,

      comentario: r.comentario,
    };

    this.modoEdicion.set(true);
  }

 guardarEdicion() {
  const r = this.miResena();

  if (!r) return;

  this.loading.set(true);
  this.mensajeError.set('');
  this.mensajeExito.set('');

  this.resenasService
    .editarResena(r.id, this.nuevaResena)
    .subscribe({
      next: (resp: any) => {

        this.miResena.set({
          ...r,
          puntuacion: this.nuevaResena.puntuacion,
          comentario: this.nuevaResena.comentario
        });

        this.modoEdicion.set(false);
        this.loading.set(false);

        // 👇 mensaje backend
        this.mensajeExito.set(resp.mensaje);
      },

      error: (err) => {
        this.loading.set(false);
        this.mensajeError.set(
          err?.error?.mensaje || 'Error al actualizar la reseña'
        );
      }
    });
}
eliminar() {
  const r = this.miResena();

  if (!r) return;

  this.loading.set(true);
  this.mensajeError.set('');
  this.mensajeExito.set('');

  this.resenasService.eliminarResena(r.id).subscribe({
    next: (resp: any) => {

      this.miResena.set(null);
      this.modoEdicion.set(false);
      this.loading.set(false);

      this.mensajeExito.set(resp.mensaje);
    },

    error: (err) => {
      this.loading.set(false);

      this.mensajeError.set(
        err?.error?.mensaje || 'Error al eliminar la reseña'
      );
    }
  });
}
}
