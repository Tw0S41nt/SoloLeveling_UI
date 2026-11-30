import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Exercise, ExerciseRequest } from '../shared/models/exercise.model';

/** All exercise requests to the SoloFit API. */
@Injectable({ providedIn: 'root' })
export class ExerciseService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/SoloFit/api/exercises';

  /** GET /SoloFit/api/exercises - every exercise in the database. */
  getExercises(): Observable<Exercise[]> {
    return this.http.get<Exercise[]>(this.apiUrl);
  }

  /** POST /SoloFit/api/exercises - saves a new exercise and returns it with its new id. */
  createExercise(request: ExerciseRequest): Observable<Exercise> {
    return this.http.post<Exercise>(this.apiUrl, request);
  }

  /** DELETE /SoloFit/api/exercises/{id} - removes an exercise from the database. */
  deleteExercise(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}