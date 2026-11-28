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

@Injectable({
  providedIn: 'root'
})
export class TemplateService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/SoloFit/api/templates/allTemplates?user_id=1';

  getTemplates(): Observable<WorkoutTemplate[]> {
    return this.http.get<WorkoutTemplate[]>(this.apiUrl);
  }

  addTemplate(name: string) {
    console.log('Adding template:', name);
  }
}