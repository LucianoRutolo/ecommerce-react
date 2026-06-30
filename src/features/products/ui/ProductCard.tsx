import { forwardRef, useEffect, useRef, useState } from "react";
import type { ComponentPropsWithRef } from "react";
import type { Product } from "../model/products.types";
import { formatCurrency } from "@/shared/lib/formatValues";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/shared/ui/Button";
import { AnimatePresence, motion } from "motion/react";

interface ProductCardProps extends ComponentPropsWithRef<"div"> {
  product?: Product;
}

export const ProductCard = forwardRef<HTMLDivElement, ProductCardProps>(
  ({ product, ...props }, ref) => {
    const [currentImage, setCurrentImage] = useState(0);
    const [direction, setDirection] = useState(1);
    const [hasMounted, setHasMounted] = useState(false);

    useEffect(() => {
      setHasMounted(true);
    }, []);

    const handleLeftButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      setDirection(-1);
      setCurrentImage((prev) => Math.max(0, prev - 1));
    };

    const handleRightButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();

      if (!product) return;
      setDirection(1);
      setCurrentImage((prev) => Math.min(product.images.length - 1, prev + 1));
    };

    const variants = {
      enter: (direction: number) => ({
        x: direction > 0 ? "100%" : "-100%",
        opacity: 0,
      }),
      center: {
        x: 0,
        opacity: 1,
      },
      exit: (direction: number) => ({
        x: direction > 0 ? "-100%" : "100%",
        opacity: 0,
      }),
    };

    return (
      <div
        ref={ref}
        {...props}
        className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      >
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.img
              key={currentImage}
              src={product?.images[currentImage]}
              alt={product?.title}
              custom={direction}
              variants={variants}
              initial={hasMounted ? "enter" : false}
              animate="center"
              whileHover={{ scale: 1.05 }}
              exit="exit"
              transition={{
                duration: 0.3,
                ease: "easeInOut",
              }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
          {currentImage > 0 && (
            <Button
              variant="secondary"
              className="absolute size-10 opacity-0 group-hover:opacity-100 left-0 top-1/2 -translate-y-1/2"
              onClick={handleLeftButtonClick}
            >
              <ChevronLeft />
            </Button>
          )}
          {product && currentImage < product.images.length - 1 && (
            <Button
              variant="secondary"
              className="absolute right-0 top-1/2 size-10 -translate-y-1/2 opacity-0 group-hover:opacity-100"
              onClick={handleRightButtonClick}
            >
              <ChevronRight />
            </Button>
          )}
        </div>

        <div className="flex flex-1 flex-col p-4">
          <div>
            <span className="text-xs uppercase tracking-wide text-gray-500">
              {product?.brand}
            </span>

            <h3 className="mt-1 line-clamp-2 min-h-14 font-medium text-gray-900">
              {product?.title}
            </h3>
          </div>

          <div className="mt-auto pt-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold">
                {formatCurrency(product?.price)}
              </span>

              {product?.discountPercentage && (
                <span className="rounded bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-600">
                  -{Math.round(product.discountPercentage)}%
                </span>
              )}
            </div>

            <div className="mt-2 flex items-center justify-between text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Star className="size-3.5" /> {product?.rating}
              </span>
              <span>Stock: {product?.stock}</span>
            </div>
          </div>
        </div>
      </div>
    );
  },
);
