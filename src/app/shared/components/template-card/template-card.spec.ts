import { Component, input, output } from '@angular/core';
import { WorkoutTemplate } from '../../../services/templateService';

@Component({
  selector: 'app-template-card',
  standalone: true,
  template: `
    <div class="card">
      <div class="card-header">
        <div>
          <h3>{{ template().dayOfWeek }}</h3>
          <p>Template #{{ template().templateId }} · User #{{ template().userId }}</p>
        </div>
        <button type="button" (click)="edit.emit(template())">Edit</button>
      </div>
      <ul>
        @for (ex of template().exercises; track ex.exerciseId) {
          <li>{{ ex.name }} (ID: {{ ex.exerciseId }})</li>
        }
      </ul>
    </div>
  `,
  styles: [`
    .card { border: 1px solid #444; padding: 12px; margin: 8px 0; border-radius: 6px; background: #1e1e2f; color: #fff; }
    .card-header { display: flex; justify-content: space-between; align-items: flex-start; }
    h3, p { margin: 0; }
    ul { margin: 8px 0 0; padding-left: 20px; }
    button { padding: 6px 12px; border: none; border-radius: 4px; background: #dc2626; color: #fff; cursor: pointer; }
  `]
})
export class TemplateCardComponent {
  template = input.required<WorkoutTemplate>();
  edit = output<WorkoutTemplate>();
}