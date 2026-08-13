import { createClient } from "@/lib/supabase/server";
import ProductDetailView from "@/views/product/ProductDetailView";
import React from "react";
import { Toaster } from "react-hot-toast";

type Props = {
  params: Promise<{ id: string }>;
};

async function DetailProductPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: product, error: errorProduct } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (errorProduct) {
    console.log(errorProduct.message);
  }
  console.log(id);
  console.log(product);
  return (
    <>
      <Toaster />
      <ProductDetailView product={product ?? []} />
    </>
  );
}

export default DetailProductPage;
