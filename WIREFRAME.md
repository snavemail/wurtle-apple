# Wurtle - Wireframe & Component Spec

## Screen 1: Login Screen
```
┌─────────────────────────────┐
│                             │
│         🏋️ WURTLE          │
│      Track Your Lifts       │
│                             │
│  ┌───────────────────────┐  │
│  │ Continue with Google   │  │
│  └───────────────────────┘  │
│  ┌───────────────────────┐  │
│  │ Continue with Apple    │  │
│  └───────────────────────┘  │
│                             │
└─────────────────────────────┘
```
- Full-screen, no tabs visible
- SSO only (no email/password)
- After login, navigate to tab layout

---

## Screen 2: History Tab (Left Tab - "Workouts")
```
┌─────────────────────────────┐
│  Workouts                   │
│─────────────────────────────│
│  Today                      │
│  ┌───────────────────────┐  │
│  │ Push Day           45m│  │
│  │ Bench, OHP, Triceps   │  │
│  │ 12 sets total         │  │
│  └───────────────────────┘  │
│                             │
│  Yesterday                  │
│  ┌───────────────────────┐  │
│  │ Pull Day           50m│  │
│  │ Deadlift, Rows, Curls │  │
│  │ 14 sets total         │  │
│  └───────────────────────┘  │
│                             │
│  Feb 10                     │
│  ┌───────────────────────┐  │
│  │ Leg Day            55m│  │
│  │ Squat, RDL, Leg Press │  │
│  │ 10 sets total         │  │
│  └───────────────────────┘  │
│                             │
│─────────────────────────────│
│ [Workouts]  [+ Log]  [Me]  │
└─────────────────────────────┘
```

### Components:
- **WorkoutCard**: Shows workout name, date, exercise summary, total sets
- **WorkoutList**: Scrollable FlatList of WorkoutCards grouped by date
- Tapping a card opens WorkoutDetail (future: for now just shows the card)

---

## Screen 3: Log Workout Tab (Middle Tab - "+ Log")
```
┌─────────────────────────────┐
│  New Workout                │
│  ┌───────────────────────┐  │
│  │ Workout Name (opt.)   │  │
│  └───────────────────────┘  │
│─────────────────────────────│
│                             │
│  Bench Press          [X]   │
│  ┌─────┬──────┬────────┐   │
│  │ Set │ Lbs  │ Reps   │   │
│  ├─────┼──────┼────────┤   │
│  │  1  │ 185  │  8     │   │
│  │  2  │ 185  │  7     │   │
│  │  3  │ 185  │  6     │   │
│  └─────┴──────┴────────┘   │
│  [+ Add Set]                │
│                             │
│  Overhead Press       [X]   │
│  ┌─────┬──────┬────────┐   │
│  │ Set │ Lbs  │ Reps   │   │
│  ├─────┼──────┼────────┤   │
│  │  1  │ 115  │  6     │   │
│  └─────┴──────┴────────┘   │
│  [+ Add Set]                │
│                             │
│  [+ Add Exercise]           │
│                             │
│  ┌───────────────────────┐  │
│  │    Save Workout       │  │
│  └───────────────────────┘  │
│─────────────────────────────│
│ [Workouts]  [+ Log]  [Me]  │
└─────────────────────────────┘
```

### Sub-screen: Exercise Picker (Modal)
```
┌─────────────────────────────┐
│  Select Exercise            │
│  ┌───────────────────────┐  │
│  │ 🔍 Search exercises   │  │
│  └───────────────────────┘  │
│                             │
│  Chest                      │
│    Bench Press              │
│    Incline Bench            │
│    Cable Fly                │
│  Back                       │
│    Barbell Row              │
│    Pull Up                  │
│    Lat Pulldown             │
│  Legs                       │
│    Squat                    │
│    Romanian Deadlift        │
│    Leg Press                │
│  ...                        │
│                             │
│  [Cancel]                   │
└─────────────────────────────┘
```

### Components:
- **ExerciseEntry**: One exercise block with name, remove button, set table
- **SetRow**: Editable row with set number, weight input, reps input
- **AddSetButton**: Appends a new empty SetRow
- **AddExerciseButton**: Opens ExercisePicker modal
- **ExercisePicker**: Modal with search + categorized exercise list
- **SaveWorkoutButton**: Validates & sends to API, then navigates to History

### State (Zustand):
```
workoutStore {
  name: string
  exercises: [{
    exerciseId: string
    exerciseName: string
    sets: [{ weight: number, reps: number }]
  }]
  addExercise(exercise)
  removeExercise(index)
  addSet(exerciseIndex)
  updateSet(exerciseIndex, setIndex, field, value)
  removeSet(exerciseIndex, setIndex)
  reset()
}
```

---

## Screen 4: Profile Tab (Right Tab - "Me")
```
┌─────────────────────────────┐
│  Profile                    │
│                             │
│       ┌─────────┐          │
│       │  Avatar  │          │
│       └─────────┘          │
│     Liam                    │
│     liam@email.com          │
│                             │
│  ┌───────────────────────┐  │
│  │ Total Workouts:  42   │  │
│  │ This Week:        3   │  │
│  │ This Month:      12   │  │
│  └───────────────────────┘  │
│                             │
│                             │
│                             │
│  ┌───────────────────────┐  │
│  │     Sign Out          │  │
│  └───────────────────────┘  │
│─────────────────────────────│
│ [Workouts]  [+ Log]  [Me]  │
└─────────────────────────────┘
```

### Components:
- **ProfileHeader**: Avatar, name, email from SSO
- **StatsCard**: Basic workout count stats
- **SignOutButton**: Clears auth, returns to login

---

## Shared Components
- **TabBar**: 3 tabs - Workouts (list icon), + Log (plus icon), Me (person icon)
- **Header**: Screen title
- **Button**: Reusable styled button
- **TextInput**: Reusable styled input
- **Card**: Reusable card container
