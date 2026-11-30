export interface Exercise {
  id: string;
  exerciseId: number;
  name: string;
  muscleGroup: string;
  category: 'Upper' | 'Lower';
  imageUrl?: string;
  description?: string | null;
  image?: string | null;
  video?: string | null;
  bodyPart?: string | null;
  primaryMuscle?: string | null;
  secondaryMuscle?: string | null;
}

export interface ExerciseDto {
  exerciseId: number;
  name: string;
  description: string;
  image: string | null;
  video: string | null;
  bodyPart: string;
  primaryMuscle: string;
  secondaryMuscle: string | null;
}

export interface ExerciseRequest {
  name: string;
  description?: string | null;
  image?: string | null;
  video?: string | null;
  bodyPart?: string | null;
  primaryMuscle?: string | null;
  secondaryMuscle?: string | null;
}

export interface ExerciseDetail {
  exerciseId: number;
  name: string;
  description?: string;
  image?: string;
  video?: string;
  bodyPart?: string;
  primaryMuscle?: string;
  secondaryMuscle?: string;
}

export type BodyPartFilterOption = 'all' | 'upper' | 'lower';