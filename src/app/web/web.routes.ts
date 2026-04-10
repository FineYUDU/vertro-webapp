import { Route, Routes } from "@angular/router";
import Web from "./web";

export const webRoutes:Routes = [
    {
        path:'',
        component:Web,
        children: [
            {
                path:'home',
                title:'Página de inicio',
                loadComponent:() => import('./views/home/home')
            },
            {
                path:'services',
                title:'Servicios',
                loadComponent:() => import('./views/services/services')
            },
            {
                path:'contact',
                title:'Contacto',
                loadComponent:() => import('./views/contact/contact')
            },
            { path:'**', pathMatch:'full', redirectTo:'home'  }
        ]
    }
];

export default webRoutes