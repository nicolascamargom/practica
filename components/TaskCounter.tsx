import React, { useState } from 'react';

type Task = {
  text: string;
  img: string;
};

function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);

  // Función para agregar tareas
  const agregarTarea = (titulo: string, imgUrl: string) => {
    if (tasks.length >= 10) {
      alert("No puedes agregar más de 10 tareas.");
      return;
    }

    const nuevaTarea: Task = {
      text: titulo,
      img: imgUrl || "ruta/a/la/imagen.jpg",
    };
    setTasks([...tasks, nuevaTarea]);
  };

  // Función para eliminar tareas
  const eliminarTarea = (index: number) => {
    const nuevasTareas = tasks.filter((_, i) => i !== index);
    setTasks(nuevasTareas);
  };

  // Función para editar tareas
  const editarTarea = (index: number, nuevoTexto: string, nuevaImg: string) => {
    const nuevasTareas = tasks.map((tarea, i) =>
      i === index
        ? { ...tarea, text: nuevoTexto, img: nuevaImg || tarea.img }
        : tarea
    );
    setTasks(nuevasTareas);
  };

  return (
    <div>
      <h2>Lista de Tareas</h2>

      {/* Componente TaskCounter */}
      <TaskCounter taskCount={tasks.length} />

      {/* Botón para agregar tarea */}
      <button
        onClick={() => {
          const texto = prompt("Texto de la nueva tarea:") || "Nueva Tarea";
          const imagen = prompt("URL de la imagen de la tarea:") || "ruta/a/la/imagen.jpg";
          agregarTarea(texto, imagen);
        }}
        disabled={tasks.length >= 10}  // Deshabilitar el botón si hay 10 tareas
      >
        Agregar Tarea
      </button>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            <img src={task.img} alt={task.text} width={50} height={50} />
            <span>{task.text}</span>

            {/* Entrada para editar la URL de la imagen */}
            <input
              type="text"
              placeholder="Nueva imagen URL"
              defaultValue={task.img}
              onBlur={(e) => editarTarea(index, task.text, e.target.value)}
            />

            {/* Botones de eliminar y editar */}
            <button onClick={() => eliminarTarea(index)}>Eliminar</button>
            <button
              onClick={() =>
                editarTarea(
                  index,
                  prompt("Nuevo texto:", task.text) || task.text,
                  task.img
                )
              }
            >
              Editar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Componente TaskCounter
interface TaskCounterProps {
  taskCount: number;
}

const TaskCounter: React.FC<TaskCounterProps> = ({ taskCount }) => {
  return (
    <div>
      <h3>Total de Tareas: {taskCount}</h3>
      {taskCount >= 10 && <p>¡Has alcanzado el máximo de tareas permitidas!</p>}
    </div>
  );
};

export default TaskList;
