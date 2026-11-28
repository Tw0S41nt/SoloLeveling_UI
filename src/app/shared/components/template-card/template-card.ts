import { Component, input } from '@angular/core';
import { WorkoutTemplate } from '../../../services/templateService';

@Component({
  selector: 'app-template-card',
  standalone: true,
  template: `
    <div class="card">
      <h3>{{ template().dayOfWeek }}</h3>
      <p>Day: {{ template().dayOfWeek }}</p>
      <ul>
        @for (ex of template().exercises; track ex.exerciseId) {
          <li>{{ ex.name }}</li>
        }
      </ul>
    </div>
  `,
  styles: [`
    .card { border: 1px solid #444; padding: 12px; margin: 8px 0; border-radius: 6px; background: #1e1e2f; color: #fff; }
    ul { margin: 8px 0 0; padding-left: 20px; }
  `]
})
export class TemplateCardComponent {
  template = input.required<WorkoutTemplate>();
}