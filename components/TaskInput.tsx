import { TextInput, StyleSheet, View } from "react-native";
import React, { useState } from "react";

function TaskInput() {
  const [task, setTask] = useState<string>(''); // Definir explícitamente el tipo de estado como 'string'

  // Se define el tipo de la función para que reciba un texto (string)
  const handleChange = (text: string) => {
    setTask(text);
  };

  const handleSubmit = () => {
    console.log("Nueva tarea:", task);
    setTask('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Escribe una nueva tarea..."
        value={task}
        onChangeText={handleChange}  // onChangeText ya pasa el texto directamente
        onSubmitEditing={handleSubmit}  // Esto se puede usar para manejar el submit cuando el usuario presiona "Enter"
        returnKeyType="done"  // Tecla de retorno 'Done'
      />
    </View>
  );
}

export default TaskInput;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,  // Esquinas más suaves
    paddingHorizontal: 10,
    color: '#000',  // Texto negro
    width: '80%',
    backgroundColor: '#f0f0f0',  // Fondo gris claro
  },
});
