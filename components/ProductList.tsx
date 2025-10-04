import React from 'react';
import { FlatList, Text, Button, View } from 'react-native';
import { useProductContext } from '@/contexts/ProductContext'; // Accedemos al contexto

interface Product {
  id: number;
  name: string;
  price: number;
}

interface Props {
  onSelectProduct: (product: Product) => void; // Función para seleccionar un producto
}

const ProductList: React.FC<Props> = ({ onSelectProduct }) => {
  const { products } = useProductContext(); // Accedemos a la lista de productos desde el contexto

  return (
    <View>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ marginBottom: 10 }}>
            <Text>{item.name} - ${item.price}</Text> {/* Muestra el nombre y precio del producto */}
            <Button title="Ver Detalles" onPress={() => onSelectProduct(item)} /> {/* Botón para ver detalles */}
          </View>
        )}
      />
    </View>
  );
};

export default ProductList;
