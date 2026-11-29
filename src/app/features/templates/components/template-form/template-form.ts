import { Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  TemplateMutationRequest,
  TemplateService,
  WorkoutTemplate
} from '../../../../services/templateService';

@Component({
  selector: 'app-template-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="templateForm" (ngSubmit)="onSubmit()" class="template-form">
      <h3>{{ editingTemplate() ? 'Update Template #' + editingTemplate()!.templateId : 'Create Workout Template' }}</h3>

      <label>
        Day of Week
        <select formControlName="dayOfWeek">
          <option value="">Select a day</option>
          <option value="Monday">Monday</option>
          <option value="Tuesday">Tuesday</option>
          <option value="Wednesday">Wednesday</option>
          <option value="Thursday">Thursday</option>
          <option value="Friday">Friday</option>
          <option value="Saturday">Saturday</option>
          <option value="Sunday">Sunday</option>
        </select>
      </label>
      @if (templateForm.controls.dayOfWeek.touched && templateForm.controls.dayOfWeek.invalid) {
        <small class="error">Day of week is required.</small>
      }

      <label>
        User ID
        <input type="number" formControlName="userId" min="1" />
      </label>

      <label>
        Exercise IDs (comma-separated, e.g. 1, 3, 4)
        <input type="text" formControlName="exerciseIdsText" placeholder="1, 4" />
      </label>
      @if (templateForm.controls.exerciseIdsText.touched && templateForm.controls.exerciseIdsText.invalid) {
        <small class="error">At least one valid exercise ID is required.</small>
      }

      <div class="actions">
        <button type="submit" [disabled]="templateForm.invalid || submitting">
          {{ submitting ? 'Saving...' : (editingTemplate() ? 'Update Template' : 'Create Template') }}
        </button>
        @if (editingTemplate()) {
          <button type="button" class="secondary" (click)="cancelEdit.emit()">Cancel</button>
        }
      </div>

      @if (errorMessage) {
        <p class="error">{{ errorMessage }}</p>
      }
    </form>
  `,
  styles: [`
    .template-form { display: flex; flex-direction: column; gap: 10px; max-width: 420px; padding: 14px; border: 1px solid #334155; border-radius: 8px; background: #0f172a; color: #fff; margin-bottom: 18px; }
    label { display: flex; flex-direction: column; gap: 4px; font-size: 0.9rem; }
    input, select { padding: 8px; border-radius: 4px; border: 1px solid #475569; background: #1e293b; color: #fff; }
    .actions { display: flex; gap: 8px; margin-top: 4px; }
    button { padding: 8px 14px; border: none; border-radius: 4px; background: #dc2626; color: #fff; cursor: pointer; font-weight: 600; }
    button:disabled { opacity: 0.5; cursor: not-allowed; }
    button.secondary { background: #475569; }
    .error { color: #f87171; }
  `]
})
export class TemplateFormComponent {
  private fb = inject(FormBuilder);
  private templateService = inject(TemplateService);

  editingTemplate = input<WorkoutTemplate | null>(null);
  saved = output<void>();
  cancelEdit = output<void>();

  submitting = false;
  errorMessage = '';

  templateForm = this.fb.group({
    dayOfWeek: ['', Validators.required],
    userId: [1, [Validators.required, Validators.min(1)]],
    exerciseIdsText: ['', Validators.required]
  });

  constructor() {
    effect(() => {
      const current = this.editingTemplate();
      if (current) {
        this.templateForm.patchValue({
          dayOfWeek: current.dayOfWeek,
          userId: current.userId,
          exerciseIdsText: current.exercises.map((e) => e.exerciseId).join(', ')
        });
      } else {
        this.templateForm.reset({
          dayOfWeek: '',
          userId: 1,
          exerciseIdsText: ''
        });
      }
    });
  }

  onSubmit() {
    if (this.templateForm.invalid) {
      this.templateForm.markAllAsTouched();
      return;
    }

    const rawIds = (this.templateForm.value.exerciseIdsText ?? '')
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isInteger(n) && n > 0);

    if (rawIds.length === 0) {
      this.errorMessage = 'Enter at least one positive integer exercise ID (for example: 1, 4).';
      return;
    }

    const payload: TemplateMutationRequest = {
      userId: Number(this.templateForm.value.userId),
      dayOfWeek: this.templateForm.value.dayOfWeek!,
      exerciseIds: rawIds
    };

    this.submitting = true;
    this.errorMessage = '';

    const current = this.editingTemplate();
    const request$ = current
      ? this.templateService.updateTemplate(current.templateId, payload)
      : this.templateService.createTemplate(payload);

    request$.subscribe({
      next: () => {
        this.submitting = false;
        this.templateForm.reset({ dayOfWeek: '', userId: 1, exerciseIdsText: '' });
        this.saved.emit();
      },
      error: (err) => {
        this.submitting = false;
        this.errorMessage = err?.error?.message || 'Failed to save template. Check user ID and exercise IDs.';
      }
    });
  }
}