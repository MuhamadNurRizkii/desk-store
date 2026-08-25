import { createClient } from "@/lib/supabase/server";
import ProductsView from "@/views/admin/products/ProductsView";
import React from "react";
import { Toaster } from "react-hot-toast";

async function Productspage() {
  const supabase = await createClient();
  const { data: products } = await supabase.from("products").select(`
      id, product_name,
      price, stock,
      description,
      product_url,
      categories(
        id, 
        category_name
      )
    `);

  return (
    <>
      <ProductsView products={products ?? []} />
    </>
  );
}

export default Productspage;
