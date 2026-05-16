import { Component, OnInit } from '@angular/core';
import { AvisosService } from '../../services/avisos'; // Importo mi servicio
import { Aviso } from '../../aviso.model';           // Importo la estructura
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';    // Para la ventana modal de confirmacion

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: false // Agregamos esta linea
})
export class InicioPage implements OnInit {

  // Aqui guardare lo que traiga del servicio para mostrarlo en el HTML
  listaAvisos: Aviso[] = [];

  constructor(
    private avisosService: AvisosService,
    private router: Router,
    private alertController: AlertController // Lo necesito para la modal de borrar
  ) { }

  // Cuando la pagina se carga, traemos los avisos
  async ngOnInit() {
    this.listaAvisos = await this.avisosService.getAvisos();
  }

  // Esto es para que la lista se refresque cada vez que entramos a la pantalla
  async ionViewWillEnter() {
    this.listaAvisos = await this.avisosService.getAvisos();
  }

  // Funcion para ir a la pantalla de crear avisos
  irANuevoAviso() {
    this.router.navigate(['/nuevo-aviso']);
  }

  // Esta es la ventana modal para confirmar la eliminacion (punto clave de la pauta)
  async confirmarEliminacion(id: number) {
    const alert = await this.alertController.create({
      header: '¿Eliminar aviso?',
      message: 'Esta accion no se puede deshacer.',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          handler: async () => {
            await this.avisosService.borrarAviso(id); // Borro del almacenamiento
            this.listaAvisos = await this.avisosService.getAvisos(); // Actualizo la lista
          }
        }
      ]
    });

    await alert.present();
  }
}
