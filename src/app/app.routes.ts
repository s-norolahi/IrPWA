import { Routes } from '@angular/router';
import { HomeComponent } from '../components/home/home.component';
import { AboutComponent } from '../components/about/about.component';

// export const routes: Routes = [
//     { path: '', component: HomeComponent },
//     { path: 'about', component: AboutComponent },
// ];
export const routes: Routes = [
    {
      path: '',
      loadChildren: () => import('./modules/authentication/authentication.module').then(m => m.AuthenticationModule),
      // pathMatch: 'full'
    },
    {
      path: 'account',
      loadChildren: () => import('./modules/authentication/authentication.module').then(m => m.AuthenticationModule),
      // pathMatch: 'full'
    },
   
    {
      path: 'dashboard',
      loadChildren: () => import('./modules/dashboard/dashboard.module').then(m => m.DashboardModule),
    },
    {
      path: 'afterSale',
      loadChildren: () => import('./modules/after-sale/after-sale.module').then(m => m.AfterSaleModule),
    },
    {
      path: 'document',
      loadChildren: () => import('./modules/documentation/documentation.module').then(m => m.DocumentationModule),
    },
    {
      path: 'training',
      loadChildren: () => import('./modules/training/training.module').then(m => m.TrainingModule),
    },
  ];