import { loadRemoteModule } from '@angular-architects/native-federation';
import { Routes } from '@angular/router';
import { App } from './app';
import { HomeComponent } from './features/home/home';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'category/:name',
    loadComponent: () => import('./features/category/category').then((m) => m.CategoryComponent),
  },
  {
    path: 'product/:id',
    loadChildren: () =>
      loadRemoteModule({
        remoteName: 'product',
        exposedModule: './routes',
      }).then((m) => {
        console.log(m);
        return m.routes;
      }),
  },
  {
    path: 'account',
    loadChildren: () =>
      loadRemoteModule({
        remoteName: 'user-account',
        exposedModule: './routes',
      }).then((m) => {
        console.log(m);
        return m.routes;
      }),
  },
];
