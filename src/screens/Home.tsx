import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootParamLsit } from "../../App";
import { useNavigation } from "@react-navigation/native";

// ✅ Task type with title & time
type Task = {
  id: string;
  title: string;
  text: string;
  completed: boolean;
  time: string;
};
type LogOutNavigationProps = NativeStackNavigationProp<RootParamLsit,"SignIn">;

export default function HomeScreen() {
  const [task, setTask] = useState<string>("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState<string>("");
  const [editId, setEditId] = useState<string | null>(null);

  // Load tasks on app start
  useEffect(() => {
    loadTasks();
  }, []);

  // Save tasks whenever list changes
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const loadTasks = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem("tasks");
      if (jsonValue != null) {
        setTasks(JSON.parse(jsonValue));
      }
    } catch (e) {
      console.log("Error loading tasks", e);
    }
  };

  const saveTasks = async (tasks: Task[]) => {
    try {
      const jsonValue = JSON.stringify(tasks);
      await AsyncStorage.setItem("tasks", jsonValue);
    } catch (e) {
      console.log("Error saving tasks", e);
    }
  };

  // Add or Update task
  const handleAddTask = () => {
    if (task.trim() === "") return;

    if (editId) {
      setTasks(
        tasks.map((t) =>
          t.id === editId
            ? { ...t, text: task, time: new Date().toLocaleString() }
            : t
        )
      );
      setEditId(null);
    } else {
      const newTask: Task = {
        id: Date.now().toString(),
        title: `Task ${tasks.length + 1}`,
        text: task,
        completed: false,
        time: new Date().toLocaleString(),
      };
      setTasks([...tasks, newTask]);
    }
    setTask("");
  };

  const handleDelete = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const handleEdit = (item: Task) => {
    setTask(item.text);
    setEditId(item.id);
  };

  const toggleComplete = (id: string) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((t) => !t.completed));
  };

  const filteredTasks = tasks.filter((t) =>
    t.text.toLowerCase().includes(search.toLowerCase())
  );
    const navigator = useNavigation<LogOutNavigationProps>();

  return (
    <View style={styles.container}>
      {/* Header with title + logout button */}
      <View style={styles.header}>
        <Text style={styles.title}>My To-Do List</Text>
        <TouchableOpacity style={styles.logoutBtn}>
          <Text style={styles.logoutText}
          onPress={() => navigator.navigate("SignIn")}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Search */}
      <TextInput
        style={styles.input}
        placeholder="🔍 Search tasks..."
        value={search}
        onChangeText={setSearch}
      />

      {/* Input Field */}
      <View style={styles.row}>
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="✍️ Add a task..."
          value={task}
          onChangeText={setTask}
        />
        <TouchableOpacity style={styles.addBtn} onPress={handleAddTask}>
          <Text style={styles.addBtnText}>
            {editId ? "Update" : "Add"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Clear Completed */}
      {tasks.some((t) => t.completed) && (
        <TouchableOpacity style={styles.clearBtn} onPress={clearCompleted}>
          <Text style={styles.clearBtnText}>Clear Completed ✅</Text>
        </TouchableOpacity>
      )}

      {/* Task List */}
      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.task}>
            <TouchableOpacity onPress={() => toggleComplete(item.id)}>
              <Text style={styles.checkbox}>
                {item.completed ? "✅" : "⬜"}
              </Text>
            </TouchableOpacity>

            <View style={{ flex: 1 }}>
              <Text style={styles.taskTitle}>{item.title}</Text>
              <Text
                style={[
                  styles.taskText,
                  item.completed && styles.completedTask,
                ]}
              >
                {item.text}
              </Text>
              <Text style={styles.taskTime}>{item.time}</Text>
            </View>

            <View style={styles.taskActions}>
              <TouchableOpacity onPress={() => handleEdit(item)}>
                <Text style={styles.edit}>✏️</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleDelete(item.id)}>
                <Text style={styles.delete}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

// 🎨 Modern Styling
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    padding: 20,
    paddingTop: 50,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1f2937",
  },
  logoutBtn: {
    backgroundColor: "#ef4444",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 14,
    shadowColor: "#ef4444",
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  logoutText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#ffffff",
    fontSize: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  addBtn: {
    backgroundColor: "#3b82f6",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 14,
    marginLeft: 8,
    shadowColor: "#3b82f6",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 3,
  },
  addBtnText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  clearBtn: {
    backgroundColor: "#10b981",
    padding: 12,
    borderRadius: 14,
    marginBottom: 14,
    alignItems: "center",
    shadowColor: "#10b981",
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 2,
  },
  clearBtnText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  task: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#ffffff",
    padding: 14,
    borderRadius: 14,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: "#f3f4f6",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  checkbox: {
    fontSize: 22,
    marginRight: 12,
  },
  taskTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#2563eb",
  },
  taskText: {
    fontSize: 16,
    color: "#111827",
    fontWeight: "500",
  },
  completedTask: {
    textDecorationLine: "line-through",
    color: "#9ca3af",
  },
  taskTime: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 4,
  },
  taskActions: {
    flexDirection: "row",
  },
  edit: {
    fontSize: 20,
    marginRight: 12,
  },
  delete: {
    fontSize: 20,
    color: "#ef4444",
  },
});
