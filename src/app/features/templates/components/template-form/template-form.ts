import { Component, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { of, tap, catchError, forkJoin, map } from 'rxjs';

import { TemplateService } from '../../services/template';
import { DaySelector } from '../day-selector/day-selector';
import { SelectedExerciseList } from '../selected-exercise-list/selected-exercise-list';

import { Exercise } from '../../../../shared/models/exercise.model';
import { TemplateRequest } from '../../../../shared/models/workout-template.model';

@Component({
  selector: 'app-template-form',
  standalone: true,
  imports: [DaySelector, SelectedExerciseList],
  templateUrl: './template-form.html',
  styleUrl: './template-form.scss'
})
export class TemplateForm {

  templateService = inject(TemplateService);

  private route = inject(ActivatedRoute);
  private router = inject(Router);

  templateId = signal(
    Number(this.route.snapshot.paramMap.get('id')) || null
  );

  selectedDay = signal('Monday');
  userId = signal(1);

  saving = signal(false);
  loading = signal(this.templateId() !== null);
  loadFailed = signal(false);
  exercisesLoadFailed = signal(false);
  message = signal('');

  // Get available exercises from the database
  public availableExercises = toSignal(
    this.templateService.getExercises().pipe(
      catchError(error => {
        console.error('Unable to load exercises:', error);
        this.exercisesLoadFailed.set(true);
        return of([]);
      })
    ),
    { initialValue: [] }
  );

  // Exercise filters
  filter = signal<'All' | 'Upper' | 'Lower'>('All');
  searchText = signal('');

  filteredExercises = computed(() =>
    this.availableExercises().filter(exercise =>
      (this.filter() === 'All' ||
        exercise.category === this.filter()) &&
      exercise.name.toLowerCase().includes(
        this.searchText().toLowerCase()
      )
    )
  );

  // Load an existing template when editing
  public currentTemplate = toSignal(
    this.templateId() !== null
      ? forkJoin({
          template: this.templateService.getTemplate(
            this.templateId()!
          ),
          exercises: this.templateService.getExercises()
        }).pipe(
          tap(({ template, exercises }) => {

            this.selectedDay.set(template.dayOfWeek);
            this.userId.set(template.userId);

            const selected = exercises.filter(exercise =>
              template.exercises.some(
                item => String(item.exerciseId) === exercise.id
              )
            );

            this.templateService.selectedExercises.set(selected);

            this.loading.set(false);
          }),
          map(({ template }) => template),
          catchError(error => {
            console.error('Unable to load template:', error);

            this.loading.set(false);
            this.loadFailed.set(true);
            this.message.set('Unable to load template.');

            return of(null);
          })
        )
      : of(null).pipe(
          tap(() => {
            this.templateService.selectedExercises.set([]);
          })
        ),
    { initialValue: null }
  );

  // Add an exercise to the template
  addExercise(exercise: Exercise) {
    if (this.loading() || this.saving() || this.loadFailed()) {
      return;
    }

    this.templateService.addExercise(exercise);
  }

  // Remove an exercise from the template
  removeExercise(id: string) {
    if (this.loading() || this.saving() || this.loadFailed()) {
      return;
    }

    this.templateService.removeExercise(id);
  }

  // Check whether an exercise is already selected
  isSelected(id: string) {
    return this.templateService.selectedExercises()
      .some(exercise => exercise.id === id);
  }

  // Save the workout template to the database
  saveTemplate() {

    if (
      this.saving() ||
      this.loading() ||
      this.loadFailed() ||
      this.exercisesLoadFailed()
    ) {
      return;
    }

    const request: TemplateRequest = {
      dayOfWeek: this.selectedDay(),
      userId: this.userId(),
      exerciseIds: this.templateService.selectedExercises()
        .map(exercise => Number(exercise.id))
    };

    console.log('Sending template:', request);

    const id = this.templateId();

    const request$ = id !== null
      ? this.templateService.updateTemplate(id, request)
      : this.templateService.createTemplate(request);

    this.saving.set(true);
    this.message.set('');

    request$.subscribe({
      next: template => {

        console.log('Backend response:', template);

        this.templateId.set(template.templateId);
        this.saving.set(false);
        this.message.set('Template saved successfully!');

        this.router.navigate([
          '/templates',
          template.templateId,
          'edit'
        ]);
      },

      error: error => {

        console.error('Backend error:', error);

        this.saving.set(false);
        this.message.set('Unable to save template.');
      }
    });
  }
}