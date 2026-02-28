import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, 
  IonCard, IonCardHeader, IonCardTitle, IonIcon,
  IonFab, IonFabButton // <--- Agregados para el botón de abajo
} from '@ionic/angular/standalone';
import { Router, RouterLink } from '@angular/router'; // <--- Agregado RouterLink
import { addIcons } from 'ionicons';
import { bookOutline, megaphoneOutline, peopleOutline } from 'ionicons/icons'; // <--- Agregado peopleOutline

@Component({
  selector: 'app-seleccion-novedad',
  templateUrl: './seleccion-novedad.page.html',
  styleUrls: ['./seleccion-novedad.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar, 
    IonCard, IonCardHeader, IonCardTitle, IonIcon,
    IonFab, IonFabButton, // <--- Importados aquí
    CommonModule, FormsModule, RouterLink // <--- RouterLink habilitado
  ],
  styles: [`
    ion-content {
      --background: #fdfaf6;
    }
    .selection-container {
      margin-top: 10vh;
      padding: 20px;
      text-align: center;
    }
    .main-title {
      font-family: 'Georgia', serif;
      font-style: italic;
      font-size: 32px;
      color: #8d7b78;
      margin-bottom: 40px;
    }
    .menu-card {
      border-radius: 25px;
      margin-bottom: 25px;
      border: 2px solid #fef1ef;
      box-shadow: 0 8px 20px rgba(255, 179, 167, 0.15);
      transition: transform 0.2s;
    }
    .menu-card:active {
      transform: scale(0.95);
    }
    .icon-box {
      font-size: 60px;
      color: #ffb3a7;
      margin-top: 20px;
    }
    .card-text {
      color: #8d7b78;
      font-weight: bold;
      font-size: 20px;
    }
    /* Estilo para que el botón flotante combine con tu diseño melocotón */
    ion-fab-button {
      --background: #ffb3a7;
      --color: white;
    }
  `]
})
export class SeleccionNovedadPage {
  constructor(private router: Router) {
    // Registramos los iconos incluyendo el de contactos
    addIcons({ bookOutline, megaphoneOutline, peopleOutline });
  }

  // Función para navegar a las otras páginas
  irA(ruta: string) {
    this.router.navigate([ruta]);
  }
}