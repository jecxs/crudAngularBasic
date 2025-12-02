import {Component, inject, OnInit, signal} from '@angular/core';
import {ProductoService} from '../../services/producto.service';
import {Producto} from '../../models/productos';
import {RouterLink} from '@angular/router';


@Component({
  selector: 'app-producto-list',
  standalone: true,
  imports: [
    RouterLink
  ],
  templateUrl: `./producto-list.component.html`,
  styleUrls: ['./producto-list.component.css']

})
export class ProductoListaComponent implements OnInit {
private productoService = inject(ProductoService)

  productos = signal<Producto[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  ngOnInit() {
    this.cargarProductos();
  }

  cargarProductos():void {
    this.loading.set(true);
    this.error.set(null);

    this.productoService.obtenerTodos().subscribe({
      next: (data) => {
        this.productos.set(data)
        this.loading.set(false);
      },
      error: (err ) =>{
        this.error.set('Errror al cargar los productos' + err.message);
        this.loading.set(false);
      }

    })

  }

  eliminar(id:number):void {
    if(confirm('Estas seguro de eliminar este producto?')) {
      this.loading.set(true);

      this.productoService.eliminar(id).subscribe({
        next: () => {
          this.cargarProductos();
          alert('Producto eliminado exitosamente!');
        },
        error: (err) => {
          this.error.set('Errror al eliminar' + err.message);
          this.loading.set(false);
        }

      })



    }

  }

}

