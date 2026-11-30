import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { ExerciseService } from './exercise.service';

const URL = 'http://localhost:8080/SoloFit/api/exercises';

describe('ExerciseService', () => {
  let service: ExerciseService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ExerciseService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  it('should GET exercises from the API', () => {
    let result: unknown;
    service.getExercises().subscribe((exercises) => (result = exercises));

    const request = httpTesting.expectOne(URL);
    expect(request.request.method).toBe('GET');
    request.flush([{ exerciseId: 1, name: 'Bench Press' }]);

    expect(result).toEqual([{ exerciseId: 1, name: 'Bench Press' }]);
  });

  it('should POST a new exercise to the API', () => {
    const body = {
      name: 'Deadlift',
      description: null,
      bodyPart: 'Back',
      primaryMuscle: 'Hamstrings',
      secondaryMuscle: null,
    };
    let result: unknown;
    service.createExercise(body).subscribe((exercise) => (result = exercise));

    const request = httpTesting.expectOne(URL);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(body);
    request.flush({ exerciseId: 5, ...body });

    expect(result).toEqual({ exerciseId: 5, ...body });
  });

  it('should DELETE an exercise by id', () => {
    let done = false;
    service.deleteExercise(5).subscribe(() => (done = true));

    const request = httpTesting.expectOne(`${URL}/5`);
    expect(request.request.method).toBe('DELETE');
    request.flush(null, { status: 204, statusText: 'No Content' });

    expect(done).toBe(true);
  });
});