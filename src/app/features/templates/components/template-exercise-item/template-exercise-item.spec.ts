import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TemplateExerciseItem } from './template-exercise-item';

describe('TemplateExerciseItem', () => {
  let component: TemplateExerciseItem;
  let fixture: ComponentFixture<TemplateExerciseItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplateExerciseItem],
    }).compileComponents();

    fixture = TestBed.createComponent(TemplateExerciseItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
