import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TemplateService } from './services/template';
import { UserService } from './services/user';
import { Footer } from './shared/components/footer/footer';
import { Navbar } from './shared/components/navbar/navbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Footer, Navbar],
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