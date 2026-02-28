import { Component } from '@angular/core';
// Importamos los componentes de Ionic que usaste en el HTML
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  // ¡AQUÍ ES DONDE SE CORRIGE EL ERROR!: Agrégalos a la lista de imports
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, RouterLink],
})
export class HomePage {
  constructor() {}
}