import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core'; // Añadido CUSTOM_ELEMENTS_SCHEMA
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, 
  IonInput, IonButton, IonIcon, IonCard, IonCardHeader, 
  IonCardTitle, IonCardContent, IonSelect, IonSelectOption, 
  IonDatetime, IonDatetimeButton, IonModal, IonButtons, IonBackButton 
} from '@ionic/angular/standalone';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { addIcons } from 'ionicons';
import { megaphoneOutline } from 'ionicons/icons';

@Component({
  selector: 'app-registro-actividad',
  templateUrl: './registro-actividad.page.html',
  styleUrls: ['./registro-actividad.page.scss'],
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA], // <--- AÑADE ESTA LÍNEA AQUÍ
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, 
    IonInput, IonButton, IonIcon, IonCard, IonCardHeader, 
    IonCardTitle, IonCardContent, IonSelect, IonSelectOption, 
    IonDatetime, IonDatetimeButton, IonModal, IonButtons, IonBackButton,
    CommonModule, FormsModule, HttpClientModule
  ]
})
export class RegistroActividadPage {
  // Modelo de la actividad
  actividad = {
    nombre: '',
    tipo: '',
    fecha: new Date().toISOString()
  };

  constructor(private http: HttpClient) {
    addIcons({ megaphoneOutline });
  }

  difundirActividad() {
    // 1. Obtener contactos del localStorage
    const contactos = JSON.parse(localStorage.getItem('contactos') || '[]');

    if (contactos.length === 0) {
      alert('⚠️ No hay destinatarios. Agrega correos en Gestión de Usuarios.');
      return;
    }

    if (this.actividad.nombre && this.actividad.tipo) {
      
      // Preparamos los datos para el servidor
      const datosParaEnviar = {
        titulo: `NUEVA ACTIVIDAD: ${this.actividad.nombre}`,
        mensaje: `Te invitamos a nuestra actividad de tipo: ${this.actividad.tipo}. Fecha: ${new Date(this.actividad.fecha).toLocaleString()}`,
        portadaUrl: 'https://cdn-icons-png.flaticon.com/512/3652/3652191.png', // Icono de calendario
        destinatarios: contactos
      };

      // 2. Enviar al servidor que ya tienes encendido en el puerto 3000
      this.http.post('http://127.0.0.1:3000/enviar-aviso', datosParaEnviar)
        .subscribe({
          next: (res) => {
            alert('🚀 ¡Actividad difundida con éxito a los contactos!');
            this.actividad = { nombre: '', tipo: '', fecha: new Date().toISOString() };
          },
          error: (err) => {
            alert('❌ Error al conectar con el servidor.');
            console.error(err);
          }
        });
    } else {
      alert('Por favor, llena el nombre y tipo de actividad.');
    }
  }
}
