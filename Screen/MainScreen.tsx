// MainScreen.tsx
// MainScreen.tsx
import React, { useState } from 'react';
import { ScrollView, Text } from 'react-native';
import { useProductContext } from '@/contexts/ProductContext'; // Asegúrate de que la ruta sea correcta
import ProductInput from '@/components/ProductInput';
import ProductCounter from '@/components/ProductCounter';
import ProductList from '@/components/ProductList';
import ProductModal from '@/components/ProductModal';

const MainScreen: React.FC = () => {
  const { products } = useProductContext();  // Solo obtenemos los productos del contexto

  const [selectedProduct, setSelectedProduct] = useState<any>(null);  // Estado para el producto seleccionado
  const [modalVisible, setModalVisible] = useState(false);  // Estado para manejar la visibilidad del modal

  const handleSelectProduct = (product: any) => {
    setSelectedProduct(product);  // Guardamos el producto seleccionado
    setModalVisible(true);  // Mostramos el modal
  };

  const handleCloseModal = () => {
    setModalVisible(false);  // Cerramos el modal
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <ProductInput />  {/* Componente para agregar productos */}
      <ProductCounter />  {/* Componente para mostrar el número de productos */}
      <ProductList onSelectProduct={handleSelectProduct} />  {/* Componente para listar los productos */}

      <Text>Total productos: {products.length}</Text>  {/* Mostramos el total de productos */}

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          modalVisible={modalVisible}
          onClose={handleCloseModal}
        />
      )}
    </ScrollView>
  );
};

export default MainScreen;