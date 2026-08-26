import CatalogProduct from "@/components/ui/pages/CatalogProduct";
import Hero from "@/components/ui/pages/Hero";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import React from "react";

async function HomeView() {
  const supabase = await createClient();

  // cek role
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: role } = await supabase
    .from("users")
    .select("role")
    .eq("id", user?.id)
    .single();

  if (role?.role === "admin") {
    redirect("/admin");
  }

  const { data: category, error: categoryError } = await supabase
    .from("categories")
    .select("*");

  const { data: products, error: productError } = await supabase
    .from("products")
    .select("id, category_id, product_name, price, product_url")
    .eq("is_active", true);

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
