// TaskModal.tsx
import React from 'react';
import { Modal, Text, View, Button, Image, StyleSheet } from 'react-native';

type Task = {
  text: string;
  img: string;
};

interface TaskModalProps {
  visible: boolean;
  task: Task | null;
  onClose: () => void;
}

const TaskModal: React.FC<TaskModalProps> = ({ visible, task, onClose }) => {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {task && (
            <>
              <Text style={styles.modalText}>{task.text}</Text>
              {task.img ? (
                <Image source={{ uri: task.img }} style={styles.taskImage} />
              ) : (
                <Text style={styles.noImageText}>Sin imagen</Text>
              )}
            </>
          )}
          <Button title="Cerrar" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '80%',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalText: {
    fontSize: 22,
    marginBottom: 20,
  },
  taskImage: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  noImageText: {
    fontSize: 18,
    color: 'gray',
    marginBottom: 20,
  },
});

export default TaskModal;
