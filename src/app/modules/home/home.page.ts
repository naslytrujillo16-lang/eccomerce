import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonIcon,IonCardHeader,IonCard,IonCardTitle} from '@ionic/angular/standalone';
import { InfoUsuarioComponent } from 'src/app/components/info-usuario/info-usuario.component';
import { InfoPagoComponent } from 'src/app/components/info-pago/info-pago.component';
import { InfoDatosComponent } from 'src/app/components/info-datos/info-datos.component';


@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonCard,IonCardTitle,IonIcon,IonCardHeader,CommonModule, FormsModule,InfoUsuarioComponent,InfoPagoComponent,InfoDatosComponent]
})
// clase de tipo exportacion, para que pueda ser utilizada en otros archivos, como el app-routing.module.ts
export class HomePage implements OnInit {

  //atributos de la clase
  nombre: string = 'Diego'; //interpolacion
  bloqueado: boolean = true; //property binding
  imagen: string = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGFvhBv0sLcWKtnKkHtHEFvC8yPdRbAXDHJg&s";
  correo: string = 'diego@hotmail.com';
  direccion: string = 'Cr 16 # 39a-77';
  telefono: string = '312456789';
  link: string ="https://www.instagram.com/";

  constructor() { }

  ngOnInit() {
  }

    //metodo para bloquear o desbloquear el boton, utilizando el event binding
  //   bloquear(){
  //   this.bloqueado = !this.bloqueado;// event binding
  // }


}
