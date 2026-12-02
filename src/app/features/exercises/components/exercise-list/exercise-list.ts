import { RouterLink } from '@angular/router';
import { Component, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, of, switchMap, tap } from 'rxjs';
import { ExerciseService } from '../../../../services/exercise.service';
import { BodyPartFilter } from '../../../../shared/components/body-part-filter/body-part-filter';
import { Exercise } from '../../../../shared/models/exercise.model';
import { ExerciseDetailCard } from '../exercise-detail-card/exercise-detail-card';
import { ExerciseForm } from '../exercise-form/exercise-form';

@Component({
  imports: [RouterLink, BodyPartFilter, ExerciseDetailCard, ExerciseForm],
  selector: 'app-exercise-list',
  styleUrl: './exercise-list.scss',
  templateUrl: './exercise-list.html',
})
export class ExerciseList {
  private readonly exerciseService = inject(ExerciseService);

  /** Bumping this number makes the list fetch again from the API. */
  private readonly reloadTrigger = signal(0);

  protected readonly loaded = signal(false);
  protected readonly loadError = signal(false);
  protected readonly actionError = signal<string | null>(null);

  /** Exercises from the API. Starts as [] and is re-fetched after every create or delete. */
  readonly exercises = toSignal(
    toObservable(this.reloadTrigger).pipe(
      switchMap(() =>
        this.exerciseService.getExercises().pipe(
          tap(() => {
            this.loaded.set(true);
            this.loadError.set(false);
          }),
          catchError(() => {
            this.loadError.set(true);
            return of<Exercise[]>([]);
          }),
        ),
      ),
    ),
    { initialValue: [] },
  );

  protected reload(): void {
    this.reloadTrigger.update((count) => count + 1);
  }

  /** Called when the form saves an exercise. */
  protected onCreated(): void {
    this.actionError.set(null);
    this.reload();
  }

  /** Asks for confirmation, deletes through the API, then re-fetches the list. */
  protected onDelete(exercise: Exercise): void {
    if (!confirm(`Delete "${exercise.name}"?`)) {
      return;
    }
    this.exerciseService.deleteExercise(exercise.exerciseId).subscribe({
      next: () => {
        this.actionError.set(null);
        this.reload();
      },
      error: () => this.actionError.set(`Couldn't delete "${exercise.name}". Please try again.`),
    });
  }
}