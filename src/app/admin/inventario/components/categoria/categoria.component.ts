import { Component, inject, OnInit } from '@angular/core';
import { CategoriaService } from '../../services/categoria.service';
import { error } from 'console';


interface Categoria {
  id: number,
  nombre: string;
  detalle: string
}

@Component({
  selector: 'app-categoria',
  templateUrl: './categoria.component.html',
  styleUrl: './categoria.component.scss'
})
export class CategoriaComponent implements OnInit {

  private categoriService= inject(CategoriaService)

  categorias: Categoria[] = []
  dialog_visible: boolean = false;

  ngOnInit(): void {
    this.getCategorias()
  }

  getCategorias(){
    this.categoriService.funListar().subscribe(
      (res:any)=>{
        this.categorias=res;
      },
      (error:any)=>{
        console.log(error);
      }
    )
  }

  mostrarDialog(){
    this.dialog_visible=true;
  }

}
