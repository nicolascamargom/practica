// SecondScreen.tsx
import React, { useState } from "react";
import { View, Text, StyleSheet, Button, FlatList } from "react-native";

const SecondScreen = () => {
  const [tareas, setTareas] = useState([
    { id: "1", title: "Estudiar React Native" },
    { id: "2", title: "Practicar Expo Router" },
  ]);

  // 🔹 Componente contador
  const TaskCounter = () => (
    <Text style={styles.counter}>Total de tareas: {tareas.length}</Text>
  );

  // 🔹 Componente lista
  const TaskList = () => (
    <FlatList
      data={tareas}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.taskItem}>
          <Text style={styles.taskText}>• {item.title}</Text>
          <Button
            title="Eliminar"
            onPress={() => setTareas((prev) => prev.filter((t) => t.id !== item.id))}
          />
        </View>
      )}
    />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Segunda Pantalla</Text>
      <TaskCounter />
      <TaskList />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    paddingTop: 50,
    backgroundColor: "#f8f8f8",
  },
  header: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: "bold",
  },
  counter: {
    fontSize: 18,
    marginBottom: 20,
  },
  taskItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 10,
    marginVertical: 5,
    width: 300,
    borderRadius: 5,
    elevation: 2,
  },
  taskText: {
    fontSize: 16,
  },
});

export default SecondScreen;

