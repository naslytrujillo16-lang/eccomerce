import { Component, OnInit } from '@angular/core';
import { IonButton,IonItem, IonLabel, IonInput,IonCardHeader,IonCardTitle} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-info-datos',
  templateUrl: './info-datos.component.html',
  styleUrls: ['./info-datos.component.scss'],
  imports: [IonItem, IonLabel, IonInput,IonButton, FormsModule,IonCardHeader, IonCardTitle]
})
export class InfoDatosComponent  implements OnInit {


  nombre: string = 'daniel flores'; //interpolacion
  bloqueado: boolean = false; //property binding
  dir: string = "cl 45 # 66-99";
  tel: string = '7899654';


  constructor() { }

  ngOnInit() {}

    //metodo para bloquear o desbloquear el boton, utilizando el event binding

bloquear(){
  this.bloqueado = !this.bloqueado;
}

}
