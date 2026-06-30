import { Component, OnInit, signal } from '@angular/core';
import { ViajesService } from '../../Services/viajesService';
import { ResenasService } from '../../Services/resenasService';

@Component({
  selector: 'app-viajes-list',
  standalone: false,
  templateUrl: './viajes-list.html',
  styleUrls: ['./viajes-list.css'],
})
export class ViajesList implements OnInit {
  viajes = signal<any[]>([]);
  ranking = signal<any[]>([]);

  constructor(
    private viajesService: ViajesService,
    private resenasService: ResenasService,
  ) {}

  ngOnInit(): void {
    this.cargarViajes();
    this.cargarRanking();
  }

  filtros: any = {
    pais: '',
    fecha: '',
    precio: '',
  };

  paises: string[] = [];

  loading = signal<boolean>(false);

  mensajeInfo: string = '';

  cargarViajes(): void {
    this.loading.set(true);
    this.viajesService.getViajes().subscribe({
      next: (data) => {
        console.log('API devuelve:', data);

        this.viajes.set(data);

        this.paises = [...new Set(data.map((v) => v.pais))];
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error al cargar viajes:', err);
        this.loading.set(false);
      },
    });
  }

  buscar() {
    this.loading.set(true);

    this.viajesService.getViajes(this.filtros).subscribe({
      next: (data: any[]) => {
        if (data.length === 0) {
          this.mensajeInfo = 'No hay resultados con esos filtros. Mostrando todos los viajes.';
          this.cargarViajes();
        } else {
          this.mensajeInfo = '';
          this.viajes.set(data);
          this.loading.set(false);
        }
      },

      error: () => {
        this.loading.set(false);
      },
    });
  }
  hayFiltrosActivos(): boolean {
    return Object.values(this.filtros).some((v) => v);
  }

  limpiarFiltros() {
    this.loading.set(true);
    this.mensajeInfo = '';
    this.filtros = {
      pais: '',
      fecha: '',
      precio: '',
    };
    this.cargarViajes();
  }

  cargarRanking()
{
  this.resenasService.getRanking().subscribe({
    next:(data)=>{
      this.ranking.set(data);
    }
  });
}


}
