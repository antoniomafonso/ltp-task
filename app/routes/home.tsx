import { useState } from "react";
import { data } from "react-router";
import type { Route } from "./+types/home";

import Container from "~/components/layout/Container";
import CategorySidebar from "~/components/home/CategorySidebar";
import SortSelect from "~/components/home/SortSelect";
import ProductGrid from "~/components/home/ProductGrid";
import Pagination from "~/components/home/Pagination";

import { getProducts, getCategories } from "~/lib/api";
import { useProducts } from "~/hooks/useProducts";

export async function loader() {
  const [productsData, categories] = await Promise.all([
    getProducts({
      limit: 100,
    }),
    getCategories(),
  ]);

  return data({
    products: productsData.products,
    categories,
  });
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const {
    products,
    categories,
    sort,
    page,
    totalPages,
    totalProducts,
    searchParams,
    setSearchParams,
  } = useProducts(loaderData.products);

  const [showCategories, setShowCategories] = useState(false);

  const start = (page - 1) * 9 + 1;
  const end = Math.min(page * 9, totalProducts);

  function toggleCategory(category: string) {
    const params = new URLSearchParams(searchParams);

    const selected = params.getAll("category");

    params.delete("category");

    if (selected.includes(category)) {
      selected
        .filter((c) => c !== category)
        .forEach((c) => params.append("category", c));
    } else {
      [...selected, category].forEach((c) => params.append("category", c));
    }

    params.set("page", "1");

    setSearchParams(params);
  }

  function clearCategories() {
    const params = new URLSearchParams(searchParams);

    params.delete("category");
    params.set("page", "1");

    setSearchParams(params);
  }

  function setSort(sort: string) {
    const params = new URLSearchParams(searchParams);

    if (sort === "default") {
      params.delete("sort");
    } else {
      params.set("sort", sort);
    }

    params.set("page", "1");

    setSearchParams(params);
  }

  function setPage(page: number) {
    const params = new URLSearchParams(searchParams);

    params.set("page", String(page));

    setSearchParams(params);
  }

  return (
    <Container className="py-8 md:py-12">
      <div className="mb-6 lg:hidden">
        <button
          onClick={() => setShowCategories((prev) => !prev)}
          className="cursor-pointer rounded-lg border border-[#1F3044] px-5 py-2 text-[#1F3044]"
        >
          {showCategories ? "Hide Categories" : "Categories"}
        </button>

        {showCategories && (
          <div className="mt-6">
            <CategorySidebar
              categories={loaderData.categories}
              selectedCategories={categories}
              onToggle={toggleCategory}
              onClear={clearCategories}
            />
          </div>
        )}
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_240px] lg:gap-12">
        <div>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <SortSelect value={sort} onChange={setSort} />

            <p className="text-sm text-gray-500">
              Showing {start}-{end} of {totalProducts}
            </p>
          </div>

          <ProductGrid products={products} />

          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>

        <div className="hidden lg:block">
          <CategorySidebar
            categories={loaderData.categories}
            selectedCategories={categories}
            onToggle={toggleCategory}
            onClear={clearCategories}
          />
        </div>
      </div>
    </Container>
  );
}
