import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login-component/login-component/login-component';
import { HomeComponent } from './pages/home-component/home-component';
import { AuthComponent } from './pages/auth-component/auth-component';
import { ProductsComponent } from './pages/products-component/products-component';

export const routes: Routes = [
    {path: 'login', component: LoginComponent},
    {path: 'home', component: HomeComponent},
    {path: 'auth', component: AuthComponent},
    {path: 'products', component: ProductsComponent},
];
