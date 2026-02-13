import { View, Text, StyleSheet, FlatList, Pressable } from "react-native";
import { useEffect, useState } from "react";
import { SavedWorkout } from "@/types";
import { getWorkouts } from "@/utils/api";

export default function WorkoutsScreen() {
  const [workouts, setWorkouts] = useState<SavedWorkout[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWorkouts = async () => {
    try {
      setLoading(true);
      const data = await getWorkouts();
      setWorkouts(data);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkouts();
  }, []);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return "Today";
    if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Loading workouts...</Text>
      </View>
    );
  }

  if (workouts.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyTitle}>No workouts yet</Text>
        <Text style={styles.muted}>
          Tap the Log tab to start your first workout
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={workouts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <Pressable style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>
                {item.name || "Workout"}
              </Text>
              <Text style={styles.cardDate}>{formatDate(item.created_at)}</Text>
            </View>
            <Text style={styles.cardExercises}>
              {item.exercises.map((e) => e.exercise_name).join(", ")}
            </Text>
            <Text style={styles.cardSets}>
              {item.exercises.reduce((sum, e) => sum + e.sets.length, 0)} sets
              total
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24 },
  emptyTitle: { fontSize: 20, fontWeight: "600", marginBottom: 8 },
  muted: { color: "#888", fontSize: 14 },
  card: {
    backgroundColor: "#1a1a1a",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  cardTitle: { fontSize: 18, fontWeight: "600", color: "#fff" },
  cardDate: { fontSize: 13, color: "#888" },
  cardExercises: { fontSize: 14, color: "#aaa", marginBottom: 4 },
  cardSets: { fontSize: 13, color: "#666" },
});
