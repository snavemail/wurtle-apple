# Wurtle - Development Phases

## Phase 1: Core Workout Logger (MVP)
**Goal**: A working app where you can log workouts and see them.

- [x] Expo app with expo-router + tabs + TypeScript
- [x] Google & Apple SSO login
- [x] FastAPI backend with PostgreSQL
- [x] Auth endpoints (token exchange for SSO)
- [ ] Exercise list (seeded in DB)
- [ ] Log workout screen (add exercises, sets, reps, weight)
- [ ] Save workout to API
- [ ] View saved workouts on History tab
- [ ] Profile screen with basic info + sign out
- [ ] Zustand store for in-progress workout state

**Deliverable**: You can log in, create a workout, save it, and see it in your history.

---

## Phase 2: Workout Details & Polish
**Goal**: Make the app actually usable day-to-day.

- [ ] Workout detail view (tap a workout card to see full breakdown)
- [ ] Edit/delete workouts
- [ ] Workout timer (rest timer between sets)
- [ ] Duration tracking (start/end time of workout)
- [ ] Exercise search & filtering in picker
- [ ] Custom exercises (user can add their own)
- [ ] Input validation & error handling
- [ ] Loading states & empty states
- [ ] Pull-to-refresh on history

**Deliverable**: A polished workout logger you'd actually want to use.

---

## Phase 3: Stats & Analytics
**Goal**: The fun part - hella stats.

- [ ] Dashboard with charts (volume over time, frequency, PRs)
- [ ] Personal records tracking (1RM, max volume, etc.)
- [ ] Muscle group distribution (pie chart of what you train)
- [ ] Weekly/monthly volume trends
- [ ] Streak tracking
- [ ] Exercise-specific progress graphs
- [ ] Estimated 1RM calculations
- [ ] Body part heatmap (what have you trained recently)

**Deliverable**: Rich analytics that make you want to keep logging.

---

## Phase 4: Social & Programs
**Goal**: Make it social and add structured training.

- [ ] Friends/followers system
- [ ] Share workouts
- [ ] Activity feed
- [ ] Programs (multi-week training plans)
- [ ] Program scheduling (assign workouts to days)
- [ ] Browse & search public programs
- [ ] Save/fork programs from others

**Deliverable**: A social fitness platform with training plans.

---

## Phase 5: Sync & Offline
**Goal**: Works everywhere, always.

- [ ] Strava integration (sync workouts)
- [ ] Offline-first with local SQLite (expo-sqlite)
- [ ] Background sync when online
- [ ] Conflict resolution for offline edits
- [ ] Push notifications (reminders, social)

**Deliverable**: A production-ready app that works offline and syncs across platforms.

---

## Tech Stack

### Frontend
- **Framework**: React Native (Expo SDK 52)
- **Router**: expo-router (file-based routing with tabs)
- **State**: Zustand (in-progress workout)
- **Auth**: expo-auth-session (Google/Apple SSO)
- **Language**: TypeScript

### Backend
- **Framework**: FastAPI (Python) - auto-generates OpenAPI docs at /docs
- **Database**: PostgreSQL - solid choice, not overkill for this. Handles relational data (users, workouts, exercises, sets) well. Good for future stats queries.
- **ORM**: SQLAlchemy + Alembic (migrations)
- **Auth**: JWT tokens (issued after SSO token verification)
- **Docs**: Auto-generated at /docs (Swagger) and /redoc

### Why FastAPI + PostgreSQL?
- FastAPI gives you auto-docs for free (Swagger UI at /docs)
- Python is great for stats/analytics later (pandas, numpy)
- PostgreSQL handles relational workout data naturally
- Not overkill - it's the standard choice. SQLite would be limiting when you add social features.
