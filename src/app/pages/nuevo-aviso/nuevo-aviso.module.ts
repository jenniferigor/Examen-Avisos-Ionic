import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { NuevoAvisoPageRoutingModule } from './nuevo-aviso-routing.module';
import { NuevoAvisoPage } from './nuevo-aviso.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    NuevoAvisoPageRoutingModule
  ],
  declarations: [NuevoAvisoPage]
})
export class NuevoAvisoPageModule {}
