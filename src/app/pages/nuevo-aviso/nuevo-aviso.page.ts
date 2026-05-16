import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { AvisosService } from '../../services/avisos';
import { Router } from '@angular/router';
import { Aviso } from '../../aviso.model';

@Component({
  selector: 'app-nuevo-aviso',
  // FIJATE AQUI: Debe terminar en .html, no en .ts
  templateUrl: './nuevo-aviso.page.html', 
  styleUrls: ['./nuevo-aviso.page.scss'],
  standalone: false // Agregamos esta linea

})
export class NuevoAvisoPage implements OnInit {

  formularioAviso: FormGroup;
  fotoCapturada: string = '';

  constructor(
    private fb: FormBuilder,
    private avisosService: AvisosService,
    private router: Router
  ) {
    this.formularioAviso = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(5)]],
      descripcion: ['', [Validators.required, Validators.minLength(20)]]
    });
  }

  ngOnInit() {}

  async tomarFoto() {
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.DataUrl,
      source: CameraSource.Camera
    });

    if (image) {
      this.fotoCapturada = image.dataUrl || '';
    }
  }

  async guardar() {
    if (this.formularioAviso.valid) {
      const nuevo: Aviso = {
        id: Date.now(),
        titulo: this.formularioAviso.value.titulo,
        descripcion: this.formularioAviso.value.descripcion,
        fecha: new Date(),
        foto: this.fotoCapturada
      };

      await this.avisosService.agregarAviso(nuevo);
      this.router.navigate(['/inicio']);
    }
  }
}