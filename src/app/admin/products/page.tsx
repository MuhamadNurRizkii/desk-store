import { createClient } from "@/lib/supabase/server";
import ProductsView from "@/views/admin/products/ProductsView";
import React from "react";
import { Toaster } from "react-hot-toast";
import { getProducts } from "./actions";

async function Productspage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const supabase = await createClient();

  const { page } = await searchParams;
  const currentPage = Number(page) || 1;
  const { products, totalPages } = await getProducts(currentPage);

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
