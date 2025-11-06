import { Routes } from '@angular/router';

export default [
    {path: 'notes', loadComponent: () => import('../note-list/note-list')},
    
    {path:'**', redirectTo:'notes'}
    
] as Routes;
