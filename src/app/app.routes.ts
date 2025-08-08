import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AlertComponent } from './pages/alert/alert.component';
import { TableComponent } from './pages/table/table.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { FormComponent } from './pages/form/form.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
     { path: 'form', component: FormComponent },
      {path:'alert',component:AlertComponent},
      {path:'table',component:TableComponent},
      {path:'profile',component:ProfileComponent},
    ]
  }
];
