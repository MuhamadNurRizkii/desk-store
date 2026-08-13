import CatalogProduct from "@/components/ui/pages/CatalogProduct";
import Hero from "@/components/ui/pages/Hero";
import { createClient } from "@/lib/supabase/server";
import React from "react";

async function HomeView() {
  const supabase = await createClient();

  const { data: category, error: categoryError } = await supabase
    .from("categories")
    .select("*");

  const { data: products, error: productError } = await supabase
    .from("products")
    .select("id, category_id, product_name, price, product_url");

  if (categoryError || productError) {
    console.log(categoryError?.message || productError?.message);
  }

  return (
    <div className="w-full">
      <Hero />
      <CatalogProduct category={category ?? []} products={products ?? []} />
    </div>
  );
}

export default HomeView;
