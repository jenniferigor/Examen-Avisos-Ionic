import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Aviso } from '../../aviso.model';

@Component({
  selector: 'app-item-aviso',
  templateUrl: './item-aviso.component.html',
  styleUrls: ['./item-aviso.component.scss'],
  standalone: false
})
export class ItemAvisoComponent {
  @Input() aviso!: Aviso;
  @Output() eliminar = new EventEmitter<number>();

  onEliminar() {
    this.eliminar.emit(this.aviso.id);
  }
}