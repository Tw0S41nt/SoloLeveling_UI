import { Component, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { TemplateService, WorkoutTemplate } from '../../services/templateService';
import { TemplateCardComponent } from '../../shared/components/template-card/template-card';
import { TemplateFormComponent } from '../templates/components/template-form/template-form';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [TemplateCardComponent, TemplateFormComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  private templateService = inject(TemplateService);
  private refreshTrigger = signal(0);

  selectedTemplate = signal<WorkoutTemplate | null>(null);

  templates = toSignal(
    toObservable(this.refreshTrigger).pipe(
      switchMap(() => this.templateService.getTemplates())
    ),
    { initialValue: [] }
  );

  onSaved() {
    this.selectedTemplate.set(null);
    this.refreshTrigger.update((n) => n + 1);
  }

  onEdit(tmpl: WorkoutTemplate) {
    this.selectedTemplate.set(tmpl);
  }

  onCancelEdit() {
    this.selectedTemplate.set(null);
  }
}