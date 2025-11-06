import { Routes } from '@angular/router';
import { privateGuard, publicGuard } from './shared/guards/auth.guards';

export const routes: Routes = [
    {
        path:'auth', 
        canActivate:[publicGuard],
        loadChildren:() => import('../app/auth/features/auth-shell/auth-routing')
    },
    {
        path:'', 
        canActivate: [privateGuard],
        loadChildren:() => import('../app/notes/features/notes-shell/notes.routes')
    },
    {
        path:'**',
        redirectTo: 'auth'
    }
];
