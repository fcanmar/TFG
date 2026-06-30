import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ViajesList } from './Component/viajes-list/viajes-list';
import { Home } from './Component/home/home';
import { ViajeDetalle } from './Component/viaje-detalle/viaje-detalle';
import { guardarLoginGuard } from './Guard/loginGuard';
import { noAuthGuard } from './Guard/noAuthGuard';
import { SobreNosotros } from './Component/sobre-nosotros/sobre-nosotros';
import { PoliticaPrivacidad } from './Component/politica-privacidad/politica-privacidad';
import { TerminosCondiciones } from './Component/terminos-condiciones/terminos-condiciones';
import { PaisesVisitados } from './Component/paises-visitados/paises-visitados';
import { Perfil } from './Component/perfil/perfil';
import { Admin } from './Component/admin/admin';
import { adminGuard } from './Guard/admin-guard-guard';
import { Resenas } from './Component/resenas/resenas';

const routes: Routes = [
  { path: '', component: Home, canActivate: [noAuthGuard] },
  { path: 'inicio', component: ViajesList },
  { path: 'detalle/:id', component: ViajeDetalle, canActivate: [guardarLoginGuard] },
  { path: 'sobre-nosotros', component: SobreNosotros },
  { path: 'politica-privacidad', component: PoliticaPrivacidad },
  { path: 'terminos-condiciones', component: TerminosCondiciones },
  { path: 'mapa', component: PaisesVisitados, canActivate: [guardarLoginGuard] },
  { path: 'perfil', component: Perfil, canActivate: [guardarLoginGuard] },
  { path: 'admin',  component: Admin, canActivate: [guardarLoginGuard, adminGuard], },
  {path:'resena/:id',component:Resenas, canActivate: [guardarLoginGuard]},
  {
    path: '**',
    redirectTo: 'inicio',
    pathMatch: 'full',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
