import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton,
  IonItem, IonLabel, IonInput, IonButton, IonIcon, IonList, IonListHeader, IonCard, IonCardContent
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { personAddOutline, mailOutline, trashOutline } from 'ionicons/icons';

@Component({
  selector: 'app-gestion-usuarios',
  templateUrl: './gestion-usuarios.page.html',
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonContent, IonHeader, IonTitle, IonToolbar, 
    IonButtons, IonBackButton, IonItem, IonLabel, IonInput, IonButton, 
    IonIcon, IonList, IonListHeader, IonCard, IonCardContent
  ],
  styles: [`
    ion-content { --background: #fdfaf6; }
    .form-card { border-radius: 15px; margin-bottom: 20px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
    .title-italic { font-family: 'Georgia', serif; font-style: italic; color: #ffb3a7; text-align: center; }
  `]
})
export class GestionUsuariosPage {
  nuevoCorreo: string = '';
  listaUsuarios: string[] = JSON.parse(localStorage.getItem('contactos') || '[]');

  constructor() {
    addIcons({ personAddOutline, mailOutline, trashOutline });
  }

  agregarUsuario() {
    if (this.nuevoCorreo.includes('@')) {
      this.listaUsuarios.push(this.nuevoCorreo);
      localStorage.setItem('contactos', JSON.stringify(this.listaUsuarios));
      this.nuevoCorreo = '';
    } else {
      alert('Por favor ingresa un correo válido');
    }
  }

  eliminar(index: number) {
    this.listaUsuarios.splice(index, 1);
    localStorage.setItem('contactos', JSON.stringify(this.listaUsuarios));
  }
}
