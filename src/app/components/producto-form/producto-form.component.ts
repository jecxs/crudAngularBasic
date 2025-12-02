import {Component, inject, OnInit, signal} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {ProductoService} from '../../services/producto.service';
import {Producto} from '../../models/productos';
import {HttpErrorResponse} from '@angular/common/http';


@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [ CommonModule, ReactiveFormsModule, RouterLink ],
  templateUrl: './producto-form.component.html',
  styleUrls: ['./producto-form.component.css']

})
export class ProductoFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private productoService = inject(ProductoService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  productoForm!: FormGroup;
  esEdicion = signal<boolean>(false);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);
  productoId: number | null = null;

  ngOnInit(): void {
    this.inicializarFormulario();
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.productoId = +params['id'];
        this.esEdicion.set(true)
        this.cargarProducto(this.productoId);
      }
    })
  }
  inicializarFormulario():void {
    this.productoForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.maxLength(50)]],
      precio: [0, [Validators.required, Validators.min(0.01)]],
      descripcion: ['', [Validators.maxLength(50)]],
    })
  }
  cargarProducto(id:number):void {
    this.loading.set(true);
    this.productoService.obtenerPorId(id).subscribe({
      next: (producto: Producto) => {
        this.productoForm.patchValue(producto);
        this.loading.set(false);
      },
      error: (error) => {
        this.error.set('Errror al cargar el producto');
        this.loading.set(false);
      }
    })
  }

  guardar(): void{
    if (this.productoForm.invalid) {
      this.productoForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.error.set(null)

    const producto:Producto = this.productoForm.value;
    const operacion = this.esEdicion() ? this.productoService.actualizar(this.productoId!, producto): this.productoService.crear(producto);
    operacion.subscribe({
      next: () => {
        alert(this.esEdicion() ? 'Producto Actualizado' : 'Producto creado');
        this.router.navigate(['/productos']);
      },
      error: (error ) =>{
        this.error.set('Errror al guardar' + error.message);
        this.loading.set(false);
      }
    });
  }
  campoInvalido(campo: string):boolean {
    const control = this.productoForm.get(campo);
    return !!(control?.invalid && (control?.dirty || control?.touched));
  }
  tieneError(campo:string, codigoError: string):boolean{
    const control = this.productoForm.get(campo);
    return !!(control?.hasError(codigoError) && (control?.dirty || control?.touched));
  }





}
