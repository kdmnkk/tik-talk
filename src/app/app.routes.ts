import { Routes } from '@angular/router';
import { LoginComponent } from './@auth/login/login.component';
import { PagesComponent } from './@pages/pages/pages.component';
import { authGuard } from './@core/guards/auth-guard';
import { pagesGuard } from './@core/guards/pages-guard';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [authGuard],
  },
   {
    path: '',
    component: PagesComponent,
    canActivate: [pagesGuard],
  },
];
