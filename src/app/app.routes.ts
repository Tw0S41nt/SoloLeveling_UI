import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/components/dashboard/dashboard';
import { TemplateDetailComponent } from './features/templates/components/template-detail/template-detail';
import { TemplateForm } from './features/templates/components/template-form/template-form';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'templates/new',
    pathMatch: 'full'
  },
  {
    path: 'templates/new',
    component: TemplateForm
  },
  {
    path: 'templates/:id/edit',
    component: TemplateForm
  },
  
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'templates/:id', component: TemplateDetailComponent },
];
