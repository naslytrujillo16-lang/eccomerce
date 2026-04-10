import { Component, OnInit } from '@angular/core';
import { IonItem,IonCard,IonCardTitle,IonCardHeader,IonCardContent,IonLabel,IonButton} from '@ionic/angular/standalone';



@Component({
  selector: 'app-info-pago',
  templateUrl: './info-pago.component.html',
  styleUrls: ['./info-pago.component.scss'],
  imports: [IonItem,IonCard,IonCardTitle,IonCardContent,IonCardHeader,IonLabel, IonButton]
})

export class InfoPagoComponent  implements OnInit {

  pago: string = 'Diego';
  cuenta: string = '0099887766';
  caducidad: string = '2028-01-30';
  cvv: number = 372;
  pagar: boolean = true;

  constructor() { }

  ngOnInit() {}

}
