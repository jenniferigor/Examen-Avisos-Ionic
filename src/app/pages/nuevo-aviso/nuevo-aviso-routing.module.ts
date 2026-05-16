import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { NuevoAvisoPage } from './nuevo-aviso.page';

const routes: Routes = [
  {
    path: '',
    component: NuevoAvisoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class NuevoAvisoPageRoutingModule {}
