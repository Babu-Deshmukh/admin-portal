import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { AuthGuard } from './core/guards/auth.guard';


const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', loadChildren: () => import('./features/login/login.module').then(m => m.LoginModule) },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: 'profile',
        canActivate: [AuthGuard],
        data: { title: 'Profile' },
        loadChildren: () =>
          import('./features/profile/profile.module').then(m => m.ProfileModule),
      },
      {
        path: 'user',
        canActivate: [AuthGuard],
        data: { title: 'User Page' },
        loadChildren: () =>
          import('./features/user/user.module').then(m => m.UserModule),
      },
       {
        path: 'product',
        canActivate: [AuthGuard],
        data: { title: 'Product Page' },
        loadChildren: () =>
          import('./features/product/product.module').then(m => m.ProductModule),
      },
      { path: '', redirectTo: 'login', pathMatch: 'full' },
    ],
  },
  { path: '**', redirectTo: 'login' },
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
