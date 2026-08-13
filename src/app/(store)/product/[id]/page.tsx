import { createClient } from "@/lib/supabase/server";
import React from "react";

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
    <div>
      <img src={product.product_url} alt={product.product_name} />

      <h1>{product.product_name}</h1>

      <p>Rp {product.price.toLocaleString("id-ID")}</p>

      <p>Stok: {product.stock}</p>

      <p>{product.description}</p>
    </div>
  );
}

export default DetailProductPage;
