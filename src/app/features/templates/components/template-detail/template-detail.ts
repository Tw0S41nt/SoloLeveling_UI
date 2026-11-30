import { Component, effect, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { TemplateService } from '../../../../services/template';
import { Template } from '../../../../shared/models/template.model';
import { Exercise } from '../../../../shared/models/exercise.model';
import { TemplateCardComponent } from '../../../../shared/components/template-card/template-card';
import { TemplateExerciseItemComponent } from '../template-exercise-item/template-exercise-item';

@Component({
  selector: 'app-template-detail',
  standalone: true,
  imports: [RouterLink, TemplateExerciseItemComponent, TemplateCardComponent],
  templateUrl: './template-detail.html',
  styleUrl: './template-detail.scss',
})
export class TemplateDetailComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private http = inject(HttpClient);
  private templateService = inject(TemplateService);

  template = signal<Template | null>(null);
  exercises = signal<Exercise[]>([]);
  otherTemplates = signal<Template[]>([]);
  loading = signal<boolean>(true);
  errorMessage = signal<string>('');

  constructor() {
    this.route.paramMap.subscribe((params) => {
      const idParam = params.get('id');
      const templateId = idParam ? Number(idParam) : NaN;

      if (!Number.isNaN(templateId)) {
        this.loadTemplateData(templateId);
      } else {
        this.errorMessage.set('Invalid template ID.');
        this.loading.set(false);
      }
    });
  }

  private loadTemplateData(templateId: number): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.templateService.getTemplateById(templateId).subscribe({
      next: (tmpl) => {
        this.template.set(tmpl);

        // Start with summary items so exercises display right away
        const fallbackExercises: Exercise[] = tmpl.exercises.map((ex) => ({
          exerciseId: ex.exerciseId,
          name: ex.name,
        }));
        this.exercises.set(fallbackExercises);

        // Enrich with full exercise details if /api/exercises/:id is available
        tmpl.exercises.forEach((ex, index) => {
          this.http
            .get<Exercise>(`http://localhost:8080/SoloFit/api/exercises/${ex.exerciseId}`)
            .subscribe({
              next: (fullEx) => {
                this.exercises.update((current) => {
                  const updated = [...current];
                  updated[index] = { ...fullEx, name: fullEx.name || ex.name };
                  return updated;
                });
              },
              error: () => {
                // Keep summary fallback if endpoint isn't needed or returns 404
              },
            });
        });

        this.loading.set(false);
      },
      error: (err) => {
        console.error('Failed to load template:', err);
        this.errorMessage.set('Could not load template details.');
        this.loading.set(false);
      },
    });

    this.templateService.getTemplates().subscribe({
      next: (all) => {
        this.otherTemplates.set(all.filter((t) => t.templateId !== templateId));
      },
      error: (err) => console.error('Failed to load other templates:', err),
    });
  }

  onSelectTemplate(selected: Template): void {
    this.router.navigate(['/templates', selected.templateId]);
  }
}