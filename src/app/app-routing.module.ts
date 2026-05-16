import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'inicio', // Esto hace que la app empiece en la lista de avisos
    pathMatch: 'full'
  },
  {
    path: 'inicio',
    loadChildren: () => import('./pages/inicio/inicio.module').then( m => m.InicioPageModule)
  },
  {
    path: 'nuevo-aviso',
    loadChildren: () => import('./pages/nuevo-aviso/nuevo-aviso.module').then( m => m.NuevoAvisoPageModule)
  },
  {
    path: 'home',
    redirectTo: 'inicio', // Por si acaso queda algun link al home por defecto
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
