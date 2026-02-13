import * as SecureStore from "expo-secure-store";
import { AuthTokens, SavedWorkout, Exercise, User, WorkoutDraft } from "@/types";

const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:8000";

async function getHeaders(): Promise<Record<string, string>> {
  const tokensRaw = await SecureStore.getItemAsync("auth_tokens");
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (tokensRaw) {
    const tokens: AuthTokens = JSON.parse(tokensRaw);
    headers["Authorization"] = `Bearer ${tokens.access_token}`;
  }
  return headers;
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = await getHeaders();
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { ...headers, ...(options.headers as Record<string, string>) },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`API ${res.status}: ${body}`);
  }
  return res.json();
}

// ---- Auth ----
export async function loginWithGoogle(idToken: string): Promise<{ user: User; tokens: AuthTokens }> {
  return request("/auth/google", {
    method: "POST",
    body: JSON.stringify({ id_token: idToken }),
  });
}

export async function loginWithApple(identityToken: string): Promise<{ user: User; tokens: AuthTokens }> {
  return request("/auth/apple", {
    method: "POST",
    body: JSON.stringify({ identity_token: identityToken }),
  });
}

// ---- User ----
export async function getMe(): Promise<User> {
  return request("/users/me");
}

// ---- Exercises ----
export async function getExercises(): Promise<Exercise[]> {
  return request("/exercises");
}

// ---- Workouts ----
export async function saveWorkout(workout: WorkoutDraft): Promise<SavedWorkout> {
  return request("/workouts", {
    method: "POST",
    body: JSON.stringify(workout),
  });
}

export async function getWorkouts(): Promise<SavedWorkout[]> {
  return request("/workouts");
}

export async function getWorkout(id: string): Promise<SavedWorkout> {
  return request(`/workouts/${id}`);
}
