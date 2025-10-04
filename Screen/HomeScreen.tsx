import React from "react";
import TaskList from "@/components/TaskList";

function HomeScreen() {
  return (
    <div style={styles.container}>
      <h1>Gestor de Tareas</h1>

      {/* Lista de tareas */}
      <TaskList />

      {/* Botón para navegar (ejemplo en web) */}
      <button
        style={styles.button}
        onClick={() => alert("Ir a segunda pantalla (simulación)")}
      >
        Ir a segunda pantalla
      </button>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  button: {
    marginTop: "20px",
    padding: "10px 15px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default HomeScreen;
