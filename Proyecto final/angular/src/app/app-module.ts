import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './interceptors/auth.interceptor';

import { App } from './Component/app';
import { ViajesList } from './Component/viajes-list/viajes-list';
import { ViajeDetalle } from './Component/viaje-detalle/viaje-detalle';
import { Header } from './Component/header/header';
import { Footer } from './Component/footer/footer';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AppRoutingModule } from './app-routing-module';
import { Home } from './Component/home/home';
import { LoginRegister } from './Component/login-register/login-register';
import { SobreNosotros } from './Component/sobre-nosotros/sobre-nosotros';
import { PoliticaPrivacidad } from './Component/politica-privacidad/politica-privacidad';
import { TerminosCondiciones } from './Component/terminos-condiciones/terminos-condiciones';
import { PaisesVisitados } from './Component/paises-visitados/paises-visitados';
import { Perfil } from './Component/perfil/perfil';
import { Admin } from './Component/admin/admin';
import { Resenas } from './Component/resenas/resenas';


@NgModule({
  declarations: [
    App,
    ViajesList,
    ViajeDetalle,
    Header,
    Footer,
    Home,
    LoginRegister,
    SobreNosotros,
    PoliticaPrivacidad,
    TerminosCondiciones,
    PaisesVisitados,
    Perfil,
    Admin,
    Resenas
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    RouterModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
      {
    provide: HTTP_INTERCEPTORS,
    useClass: AuthInterceptor,
    multi: true
  }
  ],
  bootstrap: [App]
})
export class AppModule { }
