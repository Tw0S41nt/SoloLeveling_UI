import { Component, model, input } from '@angular/core';

@Component({
  selector: 'app-day-selector',
  imports: [],
  templateUrl: './day-selector.html',
  styleUrl: './day-selector.scss'
})
export class DaySelector {
  selectedDay = model('Monday');
  disabled = input(false);

  days = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday'
  ];
}