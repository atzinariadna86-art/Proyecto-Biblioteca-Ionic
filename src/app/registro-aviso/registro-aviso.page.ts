import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, 
  IonInput, IonTextarea, IonButton, IonIcon, IonCard, 
  IonCardHeader, IonCardTitle, IonCardContent, IonList, IonButtons, IonBackButton 
} from '@ionic/angular/standalone';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { addIcons } from 'ionicons';
import { bookOutline, imageOutline, sendOutline } from 'ionicons/icons';

@Component({
  selector: 'app-registro-aviso',
  templateUrl: './registro-aviso.page.html',
  styleUrls: ['./registro-aviso.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, 
    IonInput, IonTextarea, IonButton, IonIcon, IonCard, 
    IonCardHeader, IonCardTitle, IonCardContent, IonList,
    IonButtons, IonBackButton,
    CommonModule, FormsModule, HttpClientModule
  ],
  styles: [`
    ion-content {
      --background: #fdfaf6; 
    }
    .page-title {
      font-family: 'Georgia', serif;
      font-style: italic;
      font-size: 38px;
      color: #ffb3a7;
      text-align: center;
      margin-top: 20px;
      margin-bottom: 10px;
    }
    .form-card {
      border-radius: 20px;
      box-shadow: 0 8px 20px rgba(255, 179, 167, 0.2);
      background: #fff;
      margin: 15px;
    }
    .custom-item {
      --border-color: #fef1ef;
      margin-bottom: 10px;
    }
    .send-button {
      --background: #ffb3a7;
      --border-radius: 25px;
      font-weight: bold;
      margin-top: 20px;
    }
    .img-preview {
      width: 150px;
      height: 200px;
      object-fit: cover;
      border-radius: 10px;
      display: block;
      margin: 10px auto;
      border: 3px solid #fef1ef;
    }
  `]
})
export class RegistroAvisoPage {
  libro = { titulo: '', mensaje: '', portadaUrl: '' };

  constructor(private http: HttpClient) {
    addIcons({ bookOutline, imageOutline, sendOutline });
  }

  enviarDifusion() {
    // 1. Obtener contactos de la base de datos local
    const contactos = JSON.parse(localStorage.getItem('contactos') || '[]');

    if (contactos.length === 0) {
      alert('⚠️ No hay destinatarios. Ve a la gestión de usuarios y agrega correos primero.');
      return;
    }

    if(this.libro.portadaUrl && this.libro.titulo && this.libro.mensaje) {
      
      const datosParaEnviar = {
        titulo: this.libro.titulo,
        mensaje: this.libro.mensaje,
        portadaUrl: this.libro.portadaUrl,
        destinatarios: contactos
      };

      // USAMOS LA IP 127.0.0.1 PARA EVITAR BLOQUEOS DEL NAVEGADOR
      this.http.post('http://127.0.0.1:3000/enviar-aviso', datosParaEnviar)
        .subscribe({
          next: (res) => {
            alert('✨ ¡Aviso enviado con éxito a ' + contactos.length + ' contactos!');
            this.libro = { titulo: '', mensaje: '', portadaUrl: '' };
          },
          error: (err) => {
            // Este error sale si el servidor.js no tiene habilitado CORS
            alert('❌ Error: Asegúrate de que el servidor.js esté encendido y configurado.');
            console.error('Detalle del error:', err);
          }
        });

    } else {
      alert('Por favor, completa todos los campos y carga la portada.');
    }
  }

  cargarPortada() {
    this.libro.portadaUrl = 'https://covers.openlibrary.org/b/id/12345-M.jpg'; 
    alert('📸 Portada cargada correctamente');
  }
}