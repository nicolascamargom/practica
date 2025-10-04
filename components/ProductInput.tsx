import React, { useState } from 'react';
import { TextInput, Button, View } from 'react-native';
import { useProductContext } from '@/contexts/ProductContext'; // Importamos el contexto

const ProductInput: React.FC = () => {
  const [productName, setProductName] = useState<string>(''); // Estado para el nombre del producto
  const { addProduct } = useProductContext(); // Accedemos a la función addProduct desde el contexto

  const handleAddProduct = () => {
    if (productName.trim() !== '') {
      const newProduct = {
        id: Date.now(), // Usamos Date.now() como un ID único
        name: productName,
        price: 100, // Precio fijo para este ejemplo
      };
      addProduct(newProduct); // Llamamos a la función del contexto para agregar el producto
      setProductName(''); // Limpiamos el campo de texto
    }
  };

  return (
    <View>
      <TextInput
        placeholder="Nombre del producto"
        value={productName}
        onChangeText={setProductName} // Actualizamos el estado cuando el usuario escribe
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />
      <Button title="Agregar Producto" onPress={handleAddProduct} /> {/* Botón para agregar */}
    </View>
  );
};

export default ProductInput;
