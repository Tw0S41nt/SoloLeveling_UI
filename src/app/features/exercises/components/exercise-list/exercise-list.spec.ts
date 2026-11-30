import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExerciseList } from './exercise-list';

const URL = 'http://localhost:8080/SoloFit/api/exercises';

describe('ExerciseList', () => {
  let fixture: ComponentFixture<ExerciseList>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExerciseList],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ExerciseList);
    await fixture.whenStable();
  });

  it('should render a card for each exercise from the API', async () => {
    httpTesting.expectOne(URL).flush([
      { exerciseId: 1, name: 'Bench Press' },
      { exerciseId: 2, name: 'Squat' },
    ]);
    await fixture.whenStable();

    const cards = fixture.nativeElement.querySelectorAll('app-exercise-detail-card');
    expect(cards.length).toBe(2);
  });

  it('should show an error when the API is unreachable', async () => {
    httpTesting.expectOne(URL).flush('down', { status: 0, statusText: 'Unknown Error' });
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.error')).toBeTruthy();
  });

  
  it('should DELETE an exercise and then re-fetch the list', async () => {
    httpTesting.expectOne(URL).flush([{ exerciseId: 1, name: 'Bench Press' }]);
    await fixture.whenStable();
    window.confirm = () => true;

    fixture.nativeElement.querySelector('button.delete').click();
    const request = httpTesting.expectOne(`${URL}/1`);
    expect(request.request.method).toBe('DELETE');
    request.flush(null, { status: 204, statusText: 'No Content' });
    await fixture.whenStable();

    httpTesting.expectOne(URL).flush([]);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('app-exercise-detail-card').length).toBe(0);
  });
});