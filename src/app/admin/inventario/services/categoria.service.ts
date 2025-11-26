import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.develoment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {

  private baseurl= environment.urlServidor
  private http=inject(HttpClient)

    funListar(){
      return this.http.get(`${this.baseurl}/categoria`)
    }

    funGuardar(registro:any){
      return this.http.post(`${this.baseurl}/categoria`, registro)
    }
    funModificar(id:number, registro:any){
      return this.http.put(`${this.baseurl}/categoria/${id}`, registro)
    }

    funEliminar(id:number){
      return this.http.delete(`${this.baseurl}/categoria/${id}`)
    }
}
