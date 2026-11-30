import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/components/dashboard/dashboard';
import { ExerciseList } from './features/exercises/components/exercise-list/exercise-list';
import { TemplateDetailComponent } from './features/templates/components/template-detail/template-detail';
import { TemplateForm } from './features/templates/components/template-form/template-form';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'exercises', component: ExerciseList },
  { path: 'templates/new', component: TemplateForm },
  { path: 'templates/:id/edit', component: TemplateForm },
  { path: 'templates/:id', component: TemplateDetailComponent },
];