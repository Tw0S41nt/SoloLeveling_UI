import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TemplateService } from '../../../../services/template';
import { UserService } from '../../../../services/user';
import { Template } from '../../../../shared/models/template.model';
import { User } from '../../../../shared/models/user.model';
import { TemplateCardComponent } from '../../../../shared/components/template-card/template-card';
import { GoalCardComponent } from '../goal-card/goal-card';
import { WeeklyScheduleComponent } from '../weekly-schedule/weekly-schedule';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    RouterLink,
    WeeklyScheduleComponent,
    GoalCardComponent,
    TemplateCardComponent,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class DashboardComponent implements OnInit {
  private templateService = inject(TemplateService);
  private userService = inject(UserService);
  private router = inject(Router);

  user = signal<User | null>(null);
  templates = signal<Template[]>([]);
  loading = signal<boolean>(true);
  errorMessage = signal<string>('');

  ngOnInit(): void {
    this.userService.getCurrentUser().subscribe({
      next: (u) => this.user.set(u),
      error: (err) => console.error('Failed to load user:', err),
    });

    this.templateService.getTemplates().subscribe({
      next: (list) => {
        this.templates.set(list);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Failed to load templates:', err);
        this.errorMessage.set('Could not load workout templates.');
        this.loading.set(false);
      },
    });
  }

  onTemplateSelected(template: Template): void {
    this.router.navigate(['/templates', template.templateId]);
  }
}