import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExerciseForm } from './exercise-form';

describe('ExerciseForm', () => {
  let fixture: ComponentFixture<ExerciseForm>;
  let httpTesting: HttpTestingController;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExerciseForm],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ExerciseForm);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('should disable submit until a name is entered', () => {
    expect(element.querySelector<HTMLButtonElement>('button')!.disabled).toBe(true);
  });

  it('should POST the form and emit the created exercise', async () => {
    let emitted: unknown;
    fixture.componentInstance.created.subscribe((exercise) => (emitted = exercise));

    const name = element.querySelector<HTMLInputElement>('input[formControlName=name]')!;
    name.value = '  Deadlift ';
    name.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    element.querySelector<HTMLButtonElement>('button')!.click();

    const request = httpTesting.expectOne('http://localhost:8080/SoloFit/api/exercises');
    expect(request.request.method).toBe('POST');
    expect(request.request.body.name).toBe('Deadlift');
    request.flush({ exerciseId: 5, name: 'Deadlift' });

    expect(emitted).toEqual({ exerciseId: 5, name: 'Deadlift' });
  });
});