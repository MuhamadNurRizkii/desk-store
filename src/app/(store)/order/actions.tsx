"use server";

import { createClient } from "@/lib/supabase/server";

export const getOrder = async (userId: string) => {
  const supabase = await createClient();

  const { data: orders, error: ordersError } = await supabase
    .from("orders")
    .select(
      `
            id, created_at, tax, final_price, status, payment_method_id, order_items(
                id, quantity, subtotal, products(
                    product_name, product_url, price
                )
            )
        `,
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (ordersError) {
    return {
      success: false,
      message: ordersError.message,
      data: [],
    };
  }

  return {
    success: true,
    message: "Order berhasil diambil",
    data: orders,
  };
};
