import { Component, OnInit } from '@angular/core';
import {IonCard,IonCardHeader,IonCardTitle,IonCardContent,IonItem,IonLabel,IonButton} from '@ionic/angular/standalone';

@Component({
  selector: 'app-info-usuario',
  templateUrl: './info-usuario.component.html',
  styleUrls: ['./info-usuario.component.scss'],
  imports: [IonCard,IonCardHeader,IonCardTitle,IonCardContent,IonItem,IonLabel,IonButton]
})

export class InfoUsuarioComponent  implements OnInit {

  nombre: string = 'Diego'; //interpolacion
  bloqueado: boolean = true; //property binding
  imagen: string = "https://cdn-icons-png.flaticon.com/512/3135/3135768.png";
  correo: string = 'diego@hotmail.com';
  direccion: string = 'Cr 16 # 39a-77';
  telefono: string = '312456789';
  link: string ="https://www.instagram.com/";

  constructor() { }

  ngOnInit() {}

}
