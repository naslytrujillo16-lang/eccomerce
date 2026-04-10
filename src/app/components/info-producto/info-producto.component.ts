import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonButton,IonItem,IonLabel, IonInput, IonIcon } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { Producto } from 'src/app/data/interfaces/producto';



@Component({
  selector: 'app-info-producto',
  templateUrl: './info-producto.component.html',
  styleUrls: ['./info-producto.component.scss'],
  standalone: true,
  imports: [IonIcon, FormsModule, CommonModule, IonButton, IonItem, IonLabel, IonInput,]
})
export class InfoProductoComponent  implements OnInit {

  id!: number;
  title: string = '';
  price!: number;
  description: string = '';
  category: string = "";
  image: string = '';
  rate! : number;
  count!: number;

  
  @Output() productoCreado = new EventEmitter<Producto>();




  constructor() { }

  ngOnInit() {}

  productos(){
    console.log('ID: ' + this.id);
    console.log('Title: ' + this.title);
    console.log('Price: ' + this.price);
    console.log('Description: ' + this.description);
    console.log('Category: ' + this.category);
    console.log('Image: ' + this.image);
    console.log('Rate: ' + this.rate);
    console.log('Count: ' + this.count);
  }


  enviarProductoAlPadre() {

    this.productoCreado.emit({
      id: this.id,
      title: this.title,
      price: this.price,
      description: this.description,
      category: this.category,
      image: this.image,
      //rate: this.rate,
      //count: this.count

    });


  }



}

