import { Routes } from '@angular/router';
import {ProductoListaComponent} from './components/producto-list/producto-list.component';
import {ProductoFormComponent} from './components/producto-form/producto-form.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/productos',
    pathMatch: 'full',
  },
  {
    path: 'productos',
    component: ProductoListaComponent,
  },
  {
    path: 'productos/nuevo',
    component: ProductoFormComponent,
  },
  {
    path: 'productos/editar/:id',
    component: ProductoFormComponent,
  }

];
