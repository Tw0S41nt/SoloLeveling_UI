import { Component, input, output } from '@angular/core';
import { Template } from '../../models/template.model';

@Component({
  selector: 'app-template-card',
  standalone: true,
  templateUrl: './template-card.html',
  styleUrl: './template-card.scss',
})
export class TemplateCardComponent {
  template = input.required<Template>();
  selected = output<Template>();
}