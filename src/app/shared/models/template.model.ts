export interface ExerciseSummary {
  exerciseId: number;
  name: string;
}

export interface Template {
  templateId: number;
  dayOfWeek: string;
  userId: number;
  exercises: ExerciseSummary[];
}

export interface TemplateRequest {
  dayOfWeek: string;
  userId: number;
  exerciseIds: number[];
}