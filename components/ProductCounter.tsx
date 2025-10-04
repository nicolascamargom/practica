import React from 'react';
import { Text, View } from 'react-native';
import { useProductContext } from '@/contexts/ProductContext'; // Accedemos al contexto

const ProductCounter: React.FC = () => {
  const { products } = useProductContext(); // Obtenemos la lista de productos

  return (
    <View>
      <Text>Productos en total: {products.length}</Text> {/* Muestra la cantidad de productos */}
    </View>
  );
};

export default ProductCounter;

