import { Component, inject, OnInit } from '@angular/core';
import { CategoriaService } from '../../services/categoria.service';
import { FormControl, FormGroup } from '@angular/forms';
import Swal from 'sweetalert2';
import { title } from 'process';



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
  categoria_id: number= -1;
  categoriaForm= new FormGroup({
    nombre: new FormControl(''),
    detalle: new FormControl('')
  });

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

  guardarCategoria(){
    if(this.categoria_id>0){
    this.categoriService.funGuardar(this.categoriaForm.value).subscribe(
      (res:any)=>{
        this.dialog_visible=false;
        this.getCategorias();
        this.categoria_id=-1;
        this.alerta('MODIFICADO','La categoria se modificó con exito','success')
      },
      (error:any)=>{
        this.alerta('ERROR AL ACTUALIZAR','Verifica los datos!','error')
      }
    );
    this.categoriaForm.reset();
  }
  else{
    this.categoriService.funGuardar(this.categoriaForm.value).subscribe(
      (res:any)=>{
        this.dialog_visible=false;
        this.getCategorias();
        this.alerta('REGISTRADO','La categoria se creo con exito','success')
        
      },
      (error:any)=>{
        this.alerta('ERROR AL REGISTRAR','Verifica los datos!','error')
      }
    )
  }
  this.categoriaForm.reset();
  }

  editarCategoria(cat: Categoria){
    this.dialog_visible=true;
    this.categoria_id=cat.id;
    this.categoriaForm.setValue({nombre: cat.nombre, detalle: cat.detalle
    });
  }
  eliminarCategoria(cat: Categoria){
    Swal.fire({
      title: '¿Estás seguro de eliminar la categoria?',
      text: `Una vez eliminado no se podra recuperar`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, eliminarla!'
    }).then((result) => {
      if (result.isConfirmed) {
        this.categoriService.funEliminar(cat.id).subscribe(
          (res:any)=>{
            this.alerta('Eliminado','La categoria ha sido eliminada con exito','success')
          
            this.getCategorias();
            this.categoria_id=-1;
          },
          (error:any)=>{
                this.alerta('Error','No se pudo eliminar la categoria','error')
          }
        )
        
      }
    
  
  })
  }
  alerta(title:string, text:string, icon: 'success'|'error'|'info'|'question'){
    Swal.fire({title,text,icon
      //title: title,
     // text: text,
     // icon: icon,
    
    });
  }
}
