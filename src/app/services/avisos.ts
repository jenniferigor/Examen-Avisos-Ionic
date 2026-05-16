import { Injectable } from '@angular/core';
import { Aviso } from '../aviso.model';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class AvisosService {

  // Aqui voy a guardar la lista de todos los avisos
  private _avisos: Aviso[] = [];

  constructor() { }

  // Esta funcion sirve para leer los avisos que ya estan guardados
  async getAvisos() {
    const storage = await Preferences.get({ key: 'mis_avisos' });
    if (storage.value) {
      this._avisos = JSON.parse(storage.value);
    }
    return [...this._avisos];
  }

  // Con esto guardamos una publicacion nueva en la memoria
  async agregarAviso(nuevoAviso: Aviso) {
    this._avisos.unshift(nuevoAviso); // lo pone al principio para que se vea primero
    await Preferences.set({
      key: 'mis_avisos',
      value: JSON.stringify(this._avisos)
    });
  }

  // Esto es para cuando el usuario quiera borrar un aviso
  async borrarAviso(id: number) {
    this._avisos = this._avisos.filter(a => a.id !== id);
    await Preferences.set({
      key: 'mis_avisos',
      value: JSON.stringify(this._avisos)
    });
  }
}