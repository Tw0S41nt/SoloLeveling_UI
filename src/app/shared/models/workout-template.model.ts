import { Exercise } from './exercise.model';

export interface WorkoutTemplate {
  id: string;
  name: string;
  dayOfWeek: string;
  exercises: Exercise[];
}

export interface TemplateDto {
  templateId: number;
  dayOfWeek: string;
  userId: number;
  exercises: ExerciseSummary[];
}

export interface ExerciseSummary {
  exerciseId: number;
  name: string;
}

export interface TemplateRequest {
  dayOfWeek: string;
  userId: number;
  exerciseIds: number[];
}