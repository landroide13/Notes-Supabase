import { Routes } from '@angular/router';

export default [
    {path: 'sign-up', loadComponent: () => import('../auth-sign-up/auth-sign-up')},
    {path: 'log-in', loadComponent: () => import('../auth-log-in/auth-log-in')},
    {path:'**', redirectTo:'log-in'}
] as Routes;