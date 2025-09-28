import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login-component/login-component/login-component';
import { HomeComponent } from './pages/home-component/home-component';
import { AuthComponent } from './pages/auth-component/auth-component';
import { ProductsComponent } from './pages/products-component/products-component';
import { MainLayoutComponent } from './layout/main-layout/main-layout';
import { UsersList } from './pages/users-list/users-list';

export const routes: Routes = [
    {path: 'login', component: LoginComponent},
    {
      path: '',
      component: MainLayoutComponent,
      children: [
        {path: 'home', component: HomeComponent},
        {path: 'auth', component: AuthComponent},
        {path: 'products', component: ProductsComponent},
        {path: 'users-list', component: UsersList},
      ]
    },
    {path: '**', redirectTo: '/login'}
];
