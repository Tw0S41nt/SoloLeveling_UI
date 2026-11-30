import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TemplateService } from './services/template';
import { UserService } from './services/user';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  private templateService = inject(TemplateService);
  private userService = inject(UserService);

  ngOnInit(): void {
    this.userService.getCurrentUser().subscribe({
      next: (user) => console.log('USER 1:', user),
      error: (err) => console.error('USER ERROR:', err),
    });

    this.templateService.getTemplates().subscribe({
      next: (templates) => console.log('TEMPLATES:', templates),
      error: (err) => console.error('TEMPLATES ERROR:', err),
    });
  }
}