export interface Exercise {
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