import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { InfoProductoComponent } from 'src/app/components/info-producto/info-producto.component';
import { ListaProductoComponent } from 'src/app/components/lista-producto/lista-producto.component';
import { Producto } from 'src/app/data/interfaces/producto';



@Component({
  selector: 'app-pg-producto',
  templateUrl: './pg-producto.page.html',
  styleUrls: ['./pg-producto.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule,InfoProductoComponent, ListaProductoComponent]
})

export class PgProductoPage implements OnInit {


//productoObtenido: Producto[] = [];


productosPagina: Producto[] = [

    {
      id: 1,
      title: "Motorola Razr V3",
      price: 799,
      description: "Celular flip icónico del año 2004 ",
      category: "Y2k",
      image: "assets/phone1.png",
      rating: { rate: 0, count: 76 }
    },

    {
      id: 2,
      title: "Samsung VM-A680. ",
      price: 450,
      description: "Teléfono tipo flip de principios de los 2000, con pantalla a color interna, teclado físico",
      category: "Y2k",
      image: "assets/phone2.png",
      rating: { rate: 0, count: 44 }

    },

    {
      id: 3,
      title: "Samsung SGH-E700",
      price: 433,
      description: "Es un teléfono tipo flip, con una pequeña pantalla externa que mostraba imágenes y notificaciones",
      category: "Y2k",
      image: "assets/phone3.png",
      rating: { rate: 0, count: 71 }

    },

    {
    id: 4,
    title: "Nokia Flip Y2K",
    price: 59.99,
    description: "Celular barra clásico Samsung con teclado numérico retro",
    category: "Celulares Y2K",
    image: "assets/phone4.png",
    rating: { rate: 0, count: 30 }
  },
  {
    id: 5,
    title: "Samsung Clásico Y2K",
    price: 49.99,
    description: "Celular con pantalla, y te clado iluminado. Sonidos nuevos para tus llamadas",
    category: "Celulares Y2K",
    image: "assets/phone5.png",
    rating: { rate: 0, count: 52 }
  }

    
  ]


  


  constructor() { }

  ngOnInit() {
  }


  recibirProducto(producto: Producto) {
    this.productosPagina.push(producto);
  }


}
