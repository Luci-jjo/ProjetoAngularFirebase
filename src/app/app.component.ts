import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular'; // Importante para reconhecer o ion-app
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true, // Adicionei isso para alinhar com o Angular moderno
  imports: [IonicModule, CommonModule] // Agora ele reconhece o ion-app e ion-router-outlet
})
export class AppComponent {
  constructor() {}
}