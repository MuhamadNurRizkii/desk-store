"use server";

import { createClient } from "@/lib/supabase/server";

const ITEM_PER_PAGE = 5;

export const getProducts = async (
  page: number = 1,
  categoryId?: number,
  search?: string,
) => {
  const supabase = await createClient();

  //   set from & to
  const from = (page - 1) * ITEM_PER_PAGE;
  const to = from + ITEM_PER_PAGE - 1;

  let query = supabase.from("products").select(
    `
      id, product_name,
      category_id,
      price, stock,
      description,
      product_url,
      is_active,
      categories(
        id, 
        category_name
      )
    `,
    { count: "exact" },
  );

  // filter kategori
  if (categoryId !== undefined && categoryId !== 0) {
    query = query.eq("category_id", categoryId);
  }

  // search produk
  if (search && search.trim() !== "") {
    query = query.ilike("product_name", `%${search}%`);
  }

  const { data, error, count } = await query
    .order("id", { ascending: false })
    .range(from, to);

  if (error) {
    throw new Error(error.message);
  }

  const totalPages = Math.ceil((count ?? 0) / ITEM_PER_PAGE);

  return {
    products: data,
    totalPages,
  };
};

export const deleteProductById = async (id: number) => {
  const supabase = await createClient();

  const { error } = await supabase
    .from("products")
    .update({
      is_active: false,
    })
    .eq("id", id);

  if (error) {
    return {
      success: false,
      message: "Gagal menonaktifkan produk",
    };
  }

  return {
    success: true,
    message: "Produk Berhasil dihapus",
  };
};
