import { Component, inject } from '@angular/core';
import { ProductoService } from '../../services/producto.service';

@Component({
  selector: 'app-producto',
  templateUrl: './producto.component.html',
  styleUrl: './producto.component.scss'
})
export class ProductoComponent {
  private productoService= inject(ProductoService)

  cities:any=[
    { name: 'New York', code: 'NY'},
    { name: 'Rome', code: 'RM'},
    { name: 'Londo', code: 'LDS'},
    { name: 'Istanbul', code: 'IST'},
    { name: 'Paris', code: 'PRS'},
  ];
  products: any[] = [
    {id: 1, name: 'teclado', precio: 10.5, categoria_id: 2, stock: 15, estado: 'COMPLETO'},
    {id: 1, name: 'teclado', precio: 10.5, categoria_id: 2, stock: 15, estado: 'COMPLETO'},
    {id: 1, name: 'teclado', precio: 10.5, categoria_id: 2, stock: 15, estado: 'COMPLETO'},
    {id: 1, name: 'teclado', precio: 10.5, categoria_id: 2, stock: 15, estado: 'COMPLETO'},
    {id: 1, name: 'teclado', precio: 10.5, categoria_id: 2, stock: 15, estado: 'COMPLETO'},
    {id: 1, name: 'teclado', precio: 10.5, categoria_id: 2, stock: 15, estado: 'COMPLETO'},
    {id: 1, name: 'teclado', precio: 10.5, categoria_id: 2, stock: 15, estado: 'COMPLETO'},
    {id: 1, name: 'teclado', precio: 10.5, categoria_id: 2, stock: 15, estado: 'COMPLETO'},
    {id: 1, name: 'teclado', precio: 10.5, categoria_id: 2, stock: 15, estado: 'COMPLETO'},
    {id: 1, name: 'teclado', precio: 10.5, categoria_id: 2, stock: 15, estado: 'COMPLETO'},
    {id: 1, name: 'teclado', precio: 10.5, categoria_id: 2, stock: 15, estado: 'COMPLETO'},
    {id: 1, name: 'teclado', precio: 10.5, categoria_id: 2, stock: 15, estado: 'COMPLETO'},
    {id: 1, name: 'teclado', precio: 10.5, categoria_id: 2, stock: 15, estado: 'COMPLETO'}
  ];
  
  
  cols: any[] = [];

  constructor(){}


  openNew(){

  }

  editProduct(product: any){

  }
  
  deleteProduct(product: any){  

  }
}
