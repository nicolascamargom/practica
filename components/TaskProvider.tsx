import React, { createContext, useContext, useState, ReactNode } from 'react';

// Definir el tipo para las tareas
type Task = {
  text: string;
  img: string;
};

// Crear el contexto
interface TaskContextType {
  tasks: Task[];
  taskCount: number;
  addTask: (text: string, img: string) => void;
  removeTask: (index: number) => void;
  error: string | null; // Para manejar el mensaje de error
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

// Componente Provider que envolverá la aplicación
interface TaskProviderProps {
  children: ReactNode;
}

export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState<string | null>(null); // Estado para error

  const addTask = (text: string, img: string) => {
    if (tasks.length >= 10) {
      setError("No puedes agregar más de 10 tareas.");
      return;
    }
    setError(null); // Si todo está bien, limpiamos el error
    const newTask = { text, img };
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  const removeTask = (index: number) => {
    setTasks((prevTasks) => prevTasks.filter((_, i) => i !== index));
  };

  return (
    <TaskContext.Provider value={{ tasks, taskCount: tasks.length, addTask, removeTask, error }}>
      {children}
    </TaskContext.Provider>
  );
};

// Hook para consumir el contexto
export const useTaskContext = (): TaskContextType => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTaskContext must be used within a TaskProvider");
  }
  return context;
};
