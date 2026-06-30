import { http } from "@/shared/api/http";
import type { ProductsResponse } from "../model/products.types";

export const getProducts = async (
  search?: string,
): Promise<ProductsResponse> => {
  const query = search?.trim();

  return http<ProductsResponse>(
    `https://dummyjson.com/products${
      query ? `/search?q=${encodeURIComponent(query)}` : ""
    }`,
  );
};