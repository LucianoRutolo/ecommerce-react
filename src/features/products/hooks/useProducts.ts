import { useState } from "react";
import { getProducts } from "../api/products.api";
import type { Product } from "../model/products.types";

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchProducts = async (search?: string) => {
    setLoading(true);
    setError(null);

    try {
      const data = await getProducts(search);
      setProducts(data.products);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Ocurrió un error inesperado.");
      }
    } finally {
      setLoading(false);
    }
  };

  return {
    products,
    loading,
    error,
    searchProducts,
  };
};
