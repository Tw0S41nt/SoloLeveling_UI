import { Component, model } from '@angular/core';

@Component({
  selector: 'app-day-selector',
  imports: [],
  templateUrl: './day-selector.html',
  styleUrl: './day-selector.scss'
})
export class DaySelector {
  selectedDay = model('Monday');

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