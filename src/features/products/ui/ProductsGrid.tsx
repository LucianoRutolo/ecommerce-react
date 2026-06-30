import { useEffect } from "react";
import { useProducts } from "../hooks/useProducts";
import { ToastContainer } from "@/shared/ui/Toast";
import { useToast } from "@/shared/hooks/useToast";
import { ProductCard } from "./ProductCard";

export const ProductsGrid = () => {
  const { products, loading, error, searchProducts } = useProducts();
  const { toasts, showToast, removeToast } = useToast();

  useEffect(() => {
    searchProducts();
  }, []);

  useEffect(() => {
    if (error) showToast("Error al cargar productos", "error");
  }, [error]);

  return (
    <div className="grid grid-cols-4 gap-2 w-2/3">
      {products.length > 0 && !loading ? (
        products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))
      ) : (
        <div />
      )}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
};
