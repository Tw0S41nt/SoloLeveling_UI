// import { Component } from '@angular/core';

// @Component({
//   imports: [],
//   selector: 'app-weekly-schedule',
//   styleUrl: './weekly-schedule.scss',
//   templateUrl: './weekly-schedule.html',
// })
// export class WeeklySchedule {}

import { Component, computed, input } from '@angular/core';
import { Template } from '../../../../shared/models/template.model';

const DAY_ORDER = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

@Component({
  selector: 'app-weekly-schedule',
  standalone: true,
  templateUrl: './weekly-schedule.html',
  styleUrl: './weekly-schedule.scss',
})
export class WeeklyScheduleComponent {
  templates = input.required<Template[]>();

  sortedTemplates = computed(() => {
    return [...this.templates()].sort(
      (a, b) => DAY_ORDER.indexOf(a.dayOfWeek) - DAY_ORDER.indexOf(b.dayOfWeek)
    );
  });
}