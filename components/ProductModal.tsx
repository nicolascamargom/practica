import React from 'react';
import { Modal, Text, Button, View } from 'react-native';

interface Product {
  id: number;
  name: string;
  price: number;
}

interface Props {
  product: Product | null; // Producto seleccionado
  modalVisible: boolean; // Estado que controla si el modal está visible
  onClose: () => void; // Función para cerrar el modal
}

const ProductModal: React.FC<Props> = ({ product, modalVisible, onClose }) => {
  if (!product) return null; // Si no hay producto, no mostramos el modal

  return (
    <Modal visible={modalVisible} onRequestClose={onClose}>
      <View style={{ padding: 20 }}>
        <Text>Nombre: {product.name}</Text>
        <Text>Precio: ${product.price}</Text>
        <Button title="Cerrar" onPress={onClose} /> {/* Botón para cerrar el modal */}
      </View>
    </Modal>
  );
};

export default ProductModal;
