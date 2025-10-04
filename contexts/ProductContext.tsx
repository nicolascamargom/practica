// ProductContext.tsx
import React, { createContext, useState, useContext } from 'react';

// Definimos el tipo de Producto
type Product = {
  id: number;
  name: string;
  price: number;
};

// Definimos el tipo del contexto
type ProductContextType = {
  products: Product[];
  addProduct: (product: Product) => void;
  removeProduct: (id: number) => void;
};

// Creamos el contexto
const ProductContext = createContext<ProductContextType | undefined>(undefined);

// Componente Provider para envolver la aplicación
export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);

  const addProduct = (product: Product) => {
    setProducts((prevProducts) => [...prevProducts, product]);
  };

  const removeProduct = (id: number) => {
    setProducts((prevProducts) => prevProducts.filter((product) => product.id !== id));
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, removeProduct }}>
      {children}
    </ProductContext.Provider>
  );
};

// Hook para acceder al contexto
export const useProductContext = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProductContext debe ser usado dentro de un ProductProvider');
  }
  return context;
};
