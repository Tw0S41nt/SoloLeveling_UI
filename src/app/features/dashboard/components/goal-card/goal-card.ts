import { Component, input } from '@angular/core';

@Component({
  selector: 'app-goal-card',
  standalone: true,
  templateUrl: './goal-card.html',
  styleUrl: './goal-card.scss',
})
export class GoalCardComponent {
  goal = input<string>('');
}