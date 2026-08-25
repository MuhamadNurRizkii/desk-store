"use server";

import { createClient } from "@/lib/supabase/server";

const ITEM_PER_PAGE = 5;

export const getProducts = async (page: number = 1) => {
  const supabase = await createClient();

  //   set from & to
  const from = (page - 1) * ITEM_PER_PAGE;
  const to = from + ITEM_PER_PAGE - 1;

  const { data, error, count } = await supabase
    .from("products")
    .select(
      `
      id, product_name,
      price, stock,
      description,
      product_url,
      categories(
        id, 
        category_name
      )
    `,
      { count: "exact" },
    )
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
