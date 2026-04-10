import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'vertro',
        loadChildren: () => import('./web/web.routes'),
    },
    {
        path:'**',
        pathMatch:'full',
        redirectTo:'vertro',
    }
];
