import { createClient } from "@/lib/supabase/server";
import ProductsView from "@/views/admin/products/ProductsView";
import React from "react";
import { Toaster } from "react-hot-toast";
import { getProducts } from "./actions";

async function Productspage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; category?: string; search?: string }>;
}) {
  const { page, category, search } = await searchParams;
  const currentPage = Number(page) || 1;
  const categoryId = Number(category) || 0;

  const { products, totalPages } = await getProducts(
    currentPage,
    categoryId,
    search,
  );

  return (
    <>
      <Toaster />
      <ProductsView
        products={products ?? []}
        totalPages={totalPages}
        currentPage={currentPage}
      />
    </>
  );
}

export default Productspage;
