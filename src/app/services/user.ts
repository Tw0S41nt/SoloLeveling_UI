import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../shared/models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/SoloFit/api/users';
  private readonly defaultUserId = 1;

  getCurrentUser(): Observable<User> {
    return this.http.get<User>(`${this.baseUrl}/${this.defaultUserId}`);
  }
}