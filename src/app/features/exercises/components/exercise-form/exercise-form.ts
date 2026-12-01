import { Component, inject, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ExerciseService } from '../../../../services/exercise.service';
import { Exercise, ExerciseRequest } from '../../../../shared/models/exercise.model';

/** Reactive form that creates an exercise through the API. */
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-exercise-form',
  styleUrl: './exercise-form.scss',
  templateUrl: './exercise-form.html',
})
export class ExerciseForm {
  private readonly formBuilder = inject(FormBuilder);
  private readonly exerciseService = inject(ExerciseService);

  /** Fires with the saved exercise so the parent can refresh its list. */
  readonly created = output<Exercise>();

  // protected readonly bodyParts = ['Chest', 'Back', 'Shoulders', 'Arms', 'Legs', 'Core'];
  protected readonly bodyParts = ['Upper', 'Lower'];
  protected readonly submitting = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  protected readonly form = this.formBuilder.nonNullable.group({
    // \S = must contain at least one non-space character
    name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(50)]],
    bodyPart: [''],
    primaryMuscle: ['', Validators.maxLength(20)],
    secondaryMuscle: ['', Validators.maxLength(20)],
    description: ['', Validators.maxLength(1000)],
  });

  protected onSubmit(): void {
    if (this.form.invalid || this.submitting()) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const request: ExerciseRequest = {
      name: value.name.trim(),
      description: value.description.trim() || null,
      bodyPart: value.bodyPart || null,
      primaryMuscle: value.primaryMuscle.trim() || null,
      secondaryMuscle: value.secondaryMuscle.trim() || null,
    };

    this.submitting.set(true);
    this.errorMessage.set(null);
    this.exerciseService.createExercise(request).subscribe({
      next: (exercise) => {
        this.submitting.set(false);
        this.form.reset();
        this.created.emit(exercise);
      },
      error: () => {
        this.submitting.set(false);
        this.errorMessage.set("Couldn't save the exercise. Make sure the SoloFit API is running.");
      },
    });
  }
}