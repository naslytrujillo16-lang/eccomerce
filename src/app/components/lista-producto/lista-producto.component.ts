import { Component, OnInit, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { Producto } from 'src/app/data/interfaces/producto';



@Component({
  selector: 'app-lista-producto',
  templateUrl: './lista-producto.component.html',
  styleUrls: ['./lista-producto.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})


export class ListaProductoComponent implements OnInit {

  validador: boolean = true;


  @Input() productoComponent: Producto[] = [];

  constructor() { }

  ngOnInit() { }

}
