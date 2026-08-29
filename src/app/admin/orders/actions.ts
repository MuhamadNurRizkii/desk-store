"use server";
import { createClient } from "@/lib/supabase/server";

const ITEM_PER_PAGE = 5;

export const getOrders = async (
  page: number = 1,
  status?: string,
  search?: string,
) => {
  const supabase = await createClient();

  //   set from & to
  const from = (page - 1) * ITEM_PER_PAGE;
  const to = from + ITEM_PER_PAGE - 1;

  let query = supabase.from("orders").select(
    `
  id,
  customers:users!inner(fullname),
  created_at,
  final_price,
  status,
  payments:payment_methods(method)
  `,
    { count: "exact" },
  );

  //   filter status
  if (status?.trim() && status.trim() !== "") {
    query = query.eq("status", status);
  }
  // search customers
  if (search?.trim()) {
    query = query.ilike("users.fullname", `%${search.trim()}%`);
  }

  const { data, error, count } = await query
    .order("id", { ascending: false })
    .range(from, to);

  if (error) {
    throw new Error(error.message);
  }

  const totalPages = Math.ceil((count ?? 0) / ITEM_PER_PAGE);

  return {
    orders: data,
    totalPages,
  };
};

export const getOrderById = async (id: number) => {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("orders")
    .select(
      `
    id,
    created_at,
    total_price,
    tax,
    final_price,
    status,
    shipping_address,
    payment:payment_methods(method),
    customer:users(fullname),
    orderItems:order_items(
    id,
    quantity,
    subtotal,
    product:products(id, product_name, price, product_url)
    )
    `,
    )
    .eq("id", id)
    .single();

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  return {
    success: true,
    order: data,
  };
};

export const updateStatus = async (id: number, status: string) => {
  const supabase = await createClient();

  const { error } = await supabase
    .from("orders")
    .update({
      status: status,
    })
    .eq("id", id);

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  return {
    success: true,
    message: "Status berhasil diupdate",
  };
};
