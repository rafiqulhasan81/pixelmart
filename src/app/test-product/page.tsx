
"use client";

import { useState } from "react";
import ProductTestForm from "@/components/products/ProductTestForm";
import ProductList from "@/components/products/ProductList";

export default function TestProductPage() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleProductCreated = () => {
    setRefreshTrigger((previousValue) => previousValue + 1);
  };

  return (
    <main className="flex-1 px-4 py-10">
      <ProductTestForm onProductCreated={handleProductCreated} />

      <ProductList refreshTrigger={refreshTrigger} />
    </main>
  );
}
