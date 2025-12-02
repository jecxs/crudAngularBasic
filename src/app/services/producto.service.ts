import {Injectable, signal, inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Producto} from '../models/productos';
import {Observable} from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/productos';

  productos = signal<Producto[]>([]);
  loading = signal<boolean>(false);
  error = signal <string | null>(null);

  obtenerTodos(): Observable<Producto[]>{
    this.loading.set(true);
    this.error.set(null);

    return this.http.get<Producto[]>(this.apiUrl)

  }
  obtenerPorId(id: number): Observable<Producto>{
    return this.http.get<Producto>(`${this.apiUrl}/${id}`);

  }
  crear(producto:Producto) : Observable<Producto> {
    return this.http.post<Producto>(this.apiUrl ,producto);
  }
  actualizar(id: number, producto:Producto):Observable<Producto>{
    return this.http.put<Producto>(`${this.apiUrl}/${id}`, producto);
  }
  eliminar(id: number): Observable<void>{
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }


}
