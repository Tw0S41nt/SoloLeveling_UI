import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Template, TemplateRequest } from '../shared/models/template.model';

@Injectable({
  providedIn: 'root',
})
export class TemplateService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/SoloFit/api/templates';
  private readonly defaultUserId = 1;

  getTemplates(): Observable<Template[]> {
    return this.http.get<Template[]>(
      `${this.baseUrl}/allTemplates?user_id=${this.defaultUserId}`
    );
  }

  getTemplateById(id: number): Observable<Template> {
    return this.http.get<Template>(`${this.baseUrl}/${id}`);
  }

  createTemplate(payload: Omit<TemplateRequest, 'userId'>): Observable<Template> {
    return this.http.post<Template>(this.baseUrl, {
      ...payload,
      userId: this.defaultUserId,
    });
  }

  updateTemplate(id: number, payload: Omit<TemplateRequest, 'userId'>): Observable<Template> {
    return this.http.put<Template>(`${this.baseUrl}/${id}`, {
      ...payload,
      userId: this.defaultUserId,
    });
  }
}