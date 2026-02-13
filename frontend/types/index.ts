// ---- User ----
export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url: string | null;
  provider: "google" | "apple";
  created_at: string;
}

// ---- Auth ----
export interface AuthTokens {
  access_token: string;
  refresh_token: string;
  token_type: string;
}

export interface AuthState {
  user: User | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// ---- Exercises ----
export interface Exercise {
  id: string;
  name: string;
  muscle_group: string;
}

// ---- Workout Logging ----
export interface WorkoutSet {
  weight: number;
  reps: number;
}

export interface WorkoutExercise {
  exercise_id: string;
  exercise_name: string;
  sets: WorkoutSet[];
}

export interface WorkoutDraft {
  name: string;
  exercises: WorkoutExercise[];
}

// ---- Saved Workouts ----
export interface SavedWorkout {
  id: string;
  user_id: string;
  name: string;
  exercises: WorkoutExercise[];
  created_at: string;
}
