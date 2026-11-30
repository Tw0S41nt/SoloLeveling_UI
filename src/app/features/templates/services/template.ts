import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import {
  Exercise,
  ExerciseDto
} from '../../../shared/models/exercise.model';
import {
  TemplateDto,
  TemplateRequest
} from '../../../shared/models/workout-template.model';

@Injectable()
export class TemplateService {

  private http = inject(HttpClient);

  private apiUrl =
    'http://localhost:8080/SoloFit/api/templates';

  private exercisesUrl =
    'http://localhost:8080/SoloFit/api/exercises';

  private readonly lowerBodyParts = new Set([
    'legs',
    'leg',
    'glutes',
    'calves',
    'lower',
    'lower body',
  ]);

  selectedExercises = signal<Exercise[]>([]);

  // Get all available exercises from the database
  getExercises(): Observable<Exercise[]> {
    return this.http.get<ExerciseDto[]>(this.exercisesUrl).pipe(
      map(exercises =>
        exercises.map(exercise => {
          const normalizedBodyPart = exercise.bodyPart?.trim().toLowerCase() ?? '';
          return {
            id: String(exercise.exerciseId),
            exerciseId: exercise.exerciseId,
            name: exercise.name,
            muscleGroup: exercise.primaryMuscle,
            category: this.lowerBodyParts.has(normalizedBodyPart)
              ? ('Lower' as const)
              : ('Upper' as const),
            imageUrl: exercise.image ?? undefined,
            description: exercise.description,
            image: exercise.image,
            video: exercise.video,
            bodyPart: exercise.bodyPart,
            primaryMuscle: exercise.primaryMuscle,
            secondaryMuscle: exercise.secondaryMuscle,
          };
        })
      )
    );
  }

  // Get all saved workout templates
  getTemplates(): Observable<TemplateDto[]> {
    return this.http.get<TemplateDto[]>(this.apiUrl);
  }

  // Get a specific workout template
  getTemplate(id: number): Observable<TemplateDto> {
    return this.http.get<TemplateDto>(
      `${this.apiUrl}/${id}`
    );
  }

  // Create a new workout template
  createTemplate(request: TemplateRequest): Observable<TemplateDto> {
    return this.http.post<TemplateDto>(
      this.apiUrl,
      request
    );
  }

  // Update an existing workout template
  updateTemplate(
    id: number,
    request: TemplateRequest
  ): Observable<TemplateDto> {
    return this.http.put<TemplateDto>(
      `${this.apiUrl}/${id}`,
      request
    );
  }

  // Add an exercise to the current template
  addExercise(exercise: Exercise) {
    if (!this.selectedExercises().some(e => e.id === exercise.id)) {
      this.selectedExercises.update(items => [...items, exercise]);
    }
  }

  // Remove an exercise from the current template
  removeExercise(id: string) {
    this.selectedExercises.update(items =>
      items.filter(exercise => exercise.id !== id)
    );
  }
}