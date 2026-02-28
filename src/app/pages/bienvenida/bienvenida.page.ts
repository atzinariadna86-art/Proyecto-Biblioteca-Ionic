import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, 
  IonButton, IonIcon, IonText 
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { libraryOutline } from 'ionicons/icons';

@Component({
  selector: 'app-bienvenida',
  templateUrl: './bienvenida.page.html',
  styleUrls: ['./bienvenida.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar, 
    IonButton, IonIcon, IonText, 
    CommonModule, FormsModule, RouterLink
  ],
  styles: [`
    .welcome-bg {
      --background: #fdfaf6; /* Fondo crema suave */
    }
    .main-container {
      margin-top: 15vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 0 20px;
      text-align: center;
    }
    .icon-circle {
      background: white;
      width: 110px;
      height: 110px;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      box-shadow: 0 10px 25px rgba(255, 179, 167, 0.3);
      margin-bottom: 35px;
      font-size: 55px;
      color: #ffb3a7; /* Color melocotón */
    }
    .welcome-title {
      font-family: 'Georgia', serif; 
      font-style: italic; /* Estilo cursiva solicitado */
      font-size: 58px;    /* Letra muy grande solicitada */
      color: #ffb3a7;
      margin: 0;
      font-weight: 300;
    }
    .welcome-subtitle {
      font-size: 26px;
      color: #8d7b78;
      margin-top: 5px;
      font-weight: bold;
    }
    .welcome-text {
      color: #bcadaa;
      margin-top: 20px;
      margin-bottom: 45px;
      font-size: 18px;
      max-width: 80%;
    }
    .start-button {
      width: 100%;
      max-width: 280px;
      height: 55px;
      font-weight: bold;
      font-size: 18px;
      letter-spacing: 1px;
      --box-shadow: 0 6px 20px rgba(255, 179, 167, 0.4);
    }
  `]
})
export class BienvenidaPage {
  constructor() {
    // Registramos el icono de la biblioteca
    addIcons({ libraryOutline });
  }
}