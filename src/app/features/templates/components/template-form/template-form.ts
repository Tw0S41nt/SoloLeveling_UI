import { Component, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { of, catchError, forkJoin, switchMap, throwError } from 'rxjs';

import { TemplateService } from '../../services/template';
import { DaySelector } from '../day-selector/day-selector';
import { SelectedExerciseList } from '../selected-exercise-list/selected-exercise-list';

import { Exercise } from '../../../../shared/models/exercise.model';
import { TemplateRequest } from '../../../../shared/models/workout-template.model';

const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

@Component({
  selector: 'app-template-form',
  standalone: true,
  imports: [RouterLink, DaySelector, SelectedExerciseList],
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
  loading = signal(false);
  loadFailed = signal(false);
  exercisesLoadFailed = signal(false);
  message = signal('');

  // Get available exercises from the database
  public availableExercises = signal<Exercise[]>([]);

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

  constructor() {
    this.loadTemplateForDay(this.selectedDay(), this.templateId());
  }

  onDayChange(day: string) {
    if (this.loading() || this.saving()) return;
    this.selectedDay.set(day);
    this.loadTemplateForDay(day);
  }

  private loadTemplateForDay(day: string, routeId: number | null = null) {
    this.loading.set(true);
    this.loadFailed.set(false);
    this.exercisesLoadFailed.set(false);
    this.message.set('');
    this.templateId.set(null);
    this.templateService.selectedExercises.set([]);

    forkJoin({
      template: routeId !== null
        ? this.templateService.getTemplate(routeId)
        : this.templateService.getTemplates().pipe(
            switchMap(templates => of(templates.find(template =>
              template.dayOfWeek.toLowerCase() === day.toLowerCase() &&
              template.userId === this.userId()
            ) ?? null))
          ),
      exercises: this.templateService.getExercises().pipe(
        catchError(error => {
          this.exercisesLoadFailed.set(true);
          return throwError(() => error);
        })
      )
    }).subscribe({
      next: ({ template, exercises }) => {
        this.availableExercises.set(exercises);
        if (template) {
          this.templateId.set(template.templateId);
          this.selectedDay.set(dayNames.find(name =>
            name.toLowerCase() === template.dayOfWeek.toLowerCase()
          ) ?? template.dayOfWeek);
          this.userId.set(template.userId);
          this.templateService.selectedExercises.set(exercises.filter(exercise =>
            template.exercises.some(item => String(item.exerciseId) === exercise.id)
          ));
        }
        this.loading.set(false);
      },
      error: error => {
        console.error('Unable to load template:', error);
        this.loading.set(false);
        this.loadFailed.set(true);
        this.message.set('Unable to load template. Select a day to retry.');
      }
    });
  }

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

    const request$ = this.templateService.getTemplates().pipe(
      switchMap(templates => {
        const existing = templates.find(template =>
          template.dayOfWeek.toLowerCase() === request.dayOfWeek.toLowerCase() &&
          template.userId === request.userId
        );
        return existing
          ? this.templateService.updateTemplate(existing.templateId, request)
          : this.templateService.createTemplate(request);
      })
    );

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