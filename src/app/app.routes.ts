import { Routes } from '@angular/router';

import { DashboardComponent } from './pages/dashboard/dashboard';
import { ClientsComponent } from './pages/clients/clients';
import { ProductsComponent } from './pages/products/products';
import { OrdersComponent } from './pages/orders/orders';

export const routes: Routes = [

  {
    path: '',
    component: DashboardComponent
  },

  {
    path: 'clients',
    component: ClientsComponent
  },

  {
    path: 'products',
    component: ProductsComponent
  },

  {
    path: 'orders',
    component: OrdersComponent
  },

  {
    path: '**',
    redirectTo: ''
  }

];