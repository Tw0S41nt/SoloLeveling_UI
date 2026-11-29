import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface ExerciseSummary {
  exerciseId: number;
  name: string;
}

export interface WorkoutTemplate {
  templateId: number;
  dayOfWeek: string;
  userId: number;
  exercises: ExerciseSummary[];
}

export interface TemplateMutationRequest {
  userId: number;
  dayOfWeek: string;
  exerciseIds: number[];
}

@Injectable({
  providedIn: 'root'
})
export class TemplateService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/SoloFit/api/templates';
  private userId = 1;

  getTemplates(): Observable<WorkoutTemplate[]> {
    return this.http.get<WorkoutTemplate[]>(`${this.baseUrl}/allTemplates?user_id=${this.userId}`);
  }

  createTemplate(payload: TemplateMutationRequest): Observable<WorkoutTemplate> {
    return this.http.post<WorkoutTemplate>(this.baseUrl, payload);
  }

  updateTemplate(id: number, payload: TemplateMutationRequest): Observable<WorkoutTemplate> {
    return this.http.put<WorkoutTemplate>(`${this.baseUrl}/${id}`, payload);
  }

  addTemplate(name: string) {
    console.log('Adding template:', name);
  }
}