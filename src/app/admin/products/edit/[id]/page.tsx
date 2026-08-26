import { createClient } from "@/lib/supabase/server";
import ProductEditView from "@/views/admin/products/ProductEditView";
import React from "react";
import { Toaster } from "react-hot-toast";

async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: product, error } = await supabase
    .from("products")
    .select(
      "id, product_name, category_id, description, product_url, price, stock",
    )
    .eq("id", Number(id))
    .single();

  if (error) {
    console.log(error.message);
  }

  return (
    <>
      <Toaster />
      <ProductEditView product={product} id={Number(id)} />
    </>
  );
}

export default EditProductPage;
