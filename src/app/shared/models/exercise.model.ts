export interface Exercise {
  id: string;
  name: string;
  muscleGroup: string;
  category: 'Upper' | 'Lower';
  imageUrl?: string;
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