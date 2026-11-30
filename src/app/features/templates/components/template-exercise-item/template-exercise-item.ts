import { Component, input } from '@angular/core';
import { ExerciseDetail } from '../../../../shared/models/exercise.model';

@Component({
  selector: 'app-template-exercise-item',
  standalone: true,
  templateUrl: './template-exercise-item.html',
  styleUrl: './template-exercise-item.scss',
})
export class TemplateExerciseItemComponent {
  exercise = input.required<ExerciseDetail>();
}
