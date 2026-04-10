import { Component, computed, signal } from '@angular/core';

import { MenuRoutes } from '../../interfaces/menu-routes.interfaces';
import { RouterLink, RouterModule } from "@angular/router";

@Component({
  selector: 'nav-header',
  imports: [
    RouterLink,
    RouterModule,
  ],
  templateUrl: './nav-header.html',
  styleUrl: './nav-header.css',
})
export class NavHeader {

  public menu = signal<MenuRoutes[]>([
    {
      label:'Inicio',
      route:'home'
    },
    {
      label:'Servicios',
      route:'services'
    },
    {
      label:'Contacto',
      route:'contact'
    },
  ]);
  public menuStorage = computed<MenuRoutes[]>( () => this.menu() )

}
