import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  ScrollView,
  Modal,
  FlatList,
  Alert,
} from "react-native";
import { useState } from "react";
import { useWorkoutStore } from "@/stores/workoutStore";
import { saveWorkout } from "@/utils/api";
import { Exercise } from "@/types";
import { useRouter } from "expo-router";

const EXERCISES: Exercise[] = [
  { id: "1", name: "Bench Press", muscle_group: "Chest" },
  { id: "2", name: "Incline Dumbbell Press", muscle_group: "Chest" },
  { id: "3", name: "Cable Fly", muscle_group: "Chest" },
  { id: "4", name: "Overhead Press", muscle_group: "Shoulders" },
  { id: "5", name: "Lateral Raise", muscle_group: "Shoulders" },
  { id: "6", name: "Barbell Row", muscle_group: "Back" },
  { id: "7", name: "Pull Up", muscle_group: "Back" },
  { id: "8", name: "Lat Pulldown", muscle_group: "Back" },
  { id: "9", name: "Deadlift", muscle_group: "Back" },
  { id: "10", name: "Squat", muscle_group: "Legs" },
  { id: "11", name: "Romanian Deadlift", muscle_group: "Legs" },
  { id: "12", name: "Leg Press", muscle_group: "Legs" },
  { id: "13", name: "Leg Curl", muscle_group: "Legs" },
  { id: "14", name: "Leg Extension", muscle_group: "Legs" },
  { id: "15", name: "Barbell Curl", muscle_group: "Arms" },
  { id: "16", name: "Tricep Pushdown", muscle_group: "Arms" },
  { id: "17", name: "Hammer Curl", muscle_group: "Arms" },
  { id: "18", name: "Skull Crushers", muscle_group: "Arms" },
  { id: "19", name: "Plank", muscle_group: "Core" },
  { id: "20", name: "Cable Crunch", muscle_group: "Core" },
];

export default function LogScreen() {
  const {
    name,
    exercises,
    setName,
    addExercise,
    removeExercise,
    addSet,
    updateSet,
    removeSet,
    reset,
  } = useWorkoutStore();
  const [pickerVisible, setPickerVisible] = useState(false);
  const [search, setSearch] = useState("");
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  const filteredExercises = EXERCISES.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase())
  );

  const grouped = filteredExercises.reduce<Record<string, Exercise[]>>(
    (acc, ex) => {
      if (!acc[ex.muscle_group]) acc[ex.muscle_group] = [];
      acc[ex.muscle_group].push(ex);
      return acc;
    },
    {}
  );

  const handleSave = async () => {
    if (exercises.length === 0) {
      Alert.alert("Empty workout", "Add at least one exercise before saving.");
      return;
    }
    setSaving(true);
    try {
      await saveWorkout({ name: name || "Workout", exercises });
      reset();
      router.navigate("/");
    } catch (e: any) {
      Alert.alert("Error", e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <TextInput
        style={styles.nameInput}
        placeholder="Workout name (optional)"
        placeholderTextColor="#666"
        value={name}
        onChangeText={setName}
      />

      {exercises.map((exercise, exIdx) => (
        <View key={exIdx} style={styles.exerciseBlock}>
          <View style={styles.exerciseHeader}>
            <Text style={styles.exerciseName}>{exercise.exercise_name}</Text>
            <Pressable onPress={() => removeExercise(exIdx)}>
              <Text style={styles.removeBtn}>X</Text>
            </Pressable>
          </View>

          <View style={styles.setHeader}>
            <Text style={[styles.setLabel, { flex: 0.5 }]}>Set</Text>
            <Text style={[styles.setLabel, { flex: 1 }]}>Lbs</Text>
            <Text style={[styles.setLabel, { flex: 1 }]}>Reps</Text>
            <View style={{ width: 30 }} />
          </View>

          {exercise.sets.map((s, sIdx) => (
            <View key={sIdx} style={styles.setRow}>
              <Text style={[styles.setNum, { flex: 0.5 }]}>{sIdx + 1}</Text>
              <TextInput
                style={[styles.setInput, { flex: 1 }]}
                keyboardType="numeric"
                value={s.weight ? String(s.weight) : ""}
                onChangeText={(v) =>
                  updateSet(exIdx, sIdx, "weight", Number(v) || 0)
                }
                placeholder="0"
                placeholderTextColor="#555"
              />
              <TextInput
                style={[styles.setInput, { flex: 1 }]}
                keyboardType="numeric"
                value={s.reps ? String(s.reps) : ""}
                onChangeText={(v) =>
                  updateSet(exIdx, sIdx, "reps", Number(v) || 0)
                }
                placeholder="0"
                placeholderTextColor="#555"
              />
              <Pressable onPress={() => removeSet(exIdx, sIdx)} style={{ width: 30, alignItems: "center" }}>
                <Text style={{ color: "#666", fontSize: 16 }}>-</Text>
              </Pressable>
            </View>
          ))}

          <Pressable onPress={() => addSet(exIdx)} style={styles.addSetBtn}>
            <Text style={styles.addSetText}>+ Add Set</Text>
          </Pressable>
        </View>
      ))}

      <Pressable
        style={styles.addExerciseBtn}
        onPress={() => setPickerVisible(true)}
      >
        <Text style={styles.addExerciseText}>+ Add Exercise</Text>
      </Pressable>

      {exercises.length > 0 && (
        <Pressable
          style={[styles.saveBtn, saving && { opacity: 0.5 }]}
          onPress={handleSave}
          disabled={saving}
        >
          <Text style={styles.saveBtnText}>
            {saving ? "Saving..." : "Save Workout"}
          </Text>
        </Pressable>
      )}

      <Modal visible={pickerVisible} animationType="slide">
        <View style={styles.modal}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Exercise</Text>
            <Pressable onPress={() => { setPickerVisible(false); setSearch(""); }}>
              <Text style={styles.cancelBtn}>Cancel</Text>
            </Pressable>
          </View>
          <TextInput
            style={styles.searchInput}
            placeholder="Search exercises..."
            placeholderTextColor="#666"
            value={search}
            onChangeText={setSearch}
          />
          <FlatList
            data={Object.entries(grouped)}
            keyExtractor={([group]) => group}
            renderItem={({ item: [group, items] }) => (
              <View>
                <Text style={styles.groupTitle}>{group}</Text>
                {items.map((ex) => (
                  <Pressable
                    key={ex.id}
                    style={styles.exerciseOption}
                    onPress={() => {
                      addExercise(ex.id, ex.name);
                      setPickerVisible(false);
                      setSearch("");
                    }}
                  >
                    <Text style={styles.exerciseOptionText}>{ex.name}</Text>
                  </Pressable>
                ))}
              </View>
            )}
          />
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  nameInput: {
    backgroundColor: "#1a1a1a",
    color: "#fff",
    padding: 14,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 16,
  },
  exerciseBlock: {
    backgroundColor: "#1a1a1a",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  exerciseHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  exerciseName: { color: "#fff", fontSize: 16, fontWeight: "600" },
  removeBtn: { color: "#ff4444", fontSize: 16, fontWeight: "600", padding: 4 },
  setHeader: { flexDirection: "row", marginBottom: 6, paddingHorizontal: 4 },
  setLabel: { color: "#888", fontSize: 12, fontWeight: "600" },
  setRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
    paddingHorizontal: 4,
  },
  setNum: { color: "#888", fontSize: 14 },
  setInput: {
    backgroundColor: "#2a2a2a",
    color: "#fff",
    padding: 8,
    borderRadius: 6,
    fontSize: 14,
    marginHorizontal: 4,
    textAlign: "center",
  },
  addSetBtn: { paddingVertical: 8, alignItems: "center" },
  addSetText: { color: "#4a9eff", fontSize: 14 },
  addExerciseBtn: {
    borderWidth: 1,
    borderColor: "#333",
    borderStyle: "dashed",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginBottom: 16,
  },
  addExerciseText: { color: "#4a9eff", fontSize: 16, fontWeight: "500" },
  saveBtn: {
    backgroundColor: "#4a9eff",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginBottom: 48,
  },
  saveBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  modal: { flex: 1, backgroundColor: "#0f0f0f", paddingTop: 60 },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  modalTitle: { color: "#fff", fontSize: 22, fontWeight: "700" },
  cancelBtn: { color: "#4a9eff", fontSize: 16 },
  searchInput: {
    backgroundColor: "#1a1a1a",
    color: "#fff",
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  groupTitle: {
    color: "#888",
    fontSize: 13,
    fontWeight: "600",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 6,
    textTransform: "uppercase",
  },
  exerciseOption: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: "#222",
  },
  exerciseOptionText: { color: "#fff", fontSize: 16 },
});
