import { useMemo } from "react";
import { useSearchParams } from "react-router";

import type { Product } from "~/types/product";

const PRODUCTS_PER_PAGE = 9;

export function useProducts(allProducts: Product[]) {
  const [searchParams, setSearchParams] = useSearchParams();

  const categories = searchParams.getAll("category");

  const sort = searchParams.get("sort") ?? "default";

  const page = Number(searchParams.get("page") ?? "1");

  const filteredProducts = useMemo(() => {
    let products =
      categories.length === 0
        ? [...allProducts]
        : allProducts.filter((product) =>
            categories.includes(product.category),
          );

    switch (sort) {
      case "price-asc":
        products.sort((a, b) => a.price - b.price);
        break;

      case "price-desc":
        products.sort((a, b) => b.price - a.price);
        break;

      case "name-asc":
        products.sort((a, b) => a.title.localeCompare(b.title));
        break;

      case "name-desc":
        products.sort((a, b) => b.title.localeCompare(a.title));
        break;
    }

    return products;
  }, [allProducts, categories, sort]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE),
  );

  const currentPage = Math.min(page, totalPages);

  const products = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE,
  );

  return {
    products,
    categories,
    sort,
    page: currentPage,
    totalPages,
    totalProducts: filteredProducts.length,
    searchParams,
    setSearchParams,
  };
}
