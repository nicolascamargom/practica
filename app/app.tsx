import { ProductProvider } from "@/contexts/ProductContext";
import { ExpoRoot } from "expo-router";

export default function App() {
  const ctx = require.context("./app");

  return (
    <ProductProvider>
      <ExpoRoot context={ctx} />
    </ProductProvider>
  );
}
