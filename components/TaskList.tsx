import React from 'react';

type Task = {
    text: string;
    img: string;
};

function TaskList() {
    const [tasks, setTasks] = React.useState<Task[]>([]);

    // Agregar nueva tarea
    const agregarTarea = (titulo: string, imgUrl: string) => {
        const nuevaTarea: Task = {
            text: titulo,
            img: imgUrl || "ruta/a/la/imagen.jpg", // Usar una imagen predeterminada si no se proporciona
        };
        setTasks([...tasks, nuevaTarea]);
    };

    // Eliminar tarea
    const eliminarTarea = (index: number) => {
        const nuevasTareas = tasks.filter((_, i) => i !== index);
        setTasks(nuevasTareas);
    };

    // Editar tarea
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
            <button
                onClick={() => {
                    const texto = prompt("Texto de la nueva tarea:") || "Nueva Tarea";
                    const imagen = prompt("URL de la imagen de la tarea:") || "ruta/a/la/imagen.jpg";
                    agregarTarea(texto, imagen);
                }}
            >
                Agregar Tarea
            </button>
            <ul>
                {tasks.map((task, index) => (
                    <li key={index}>
                        {/* Si hay imagen, mostrarla, sino mostrar texto "Sin imagen" */}
                        <img src={task.img} alt={task.text} width={50} height={50} />
                        <span>{task.text}</span>

                        {/* Entrada para editar la URL de la imagen */}
                        <input
                            type="text"
                            placeholder="Nueva imagen URL"
                            defaultValue={task.img}
                            onBlur={(e) =>
                                editarTarea(index, task.text, e.target.value)
                            }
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

export default TaskList;
