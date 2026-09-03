"use server";

import { createClient } from "@/lib/supabase/server";

export const getDashboardData = async () => {
  const supabase = await createClient();

  // Products
  const { count: productCount, error: productError } = await supabase
    .from("products")
    .select("*", { count: "exact", head: true });

  if (productError) {
    throw new Error(productError.message);
  }

  // Users
  const { count: userCount, error: userError } = await supabase
    .from("users")
    .select("*", { count: "exact", head: true });

  if (userError) {
    throw new Error(userError.message);
  }

  // Orders delivered
  const { data: orders, error: ordersError } = await supabase
    .from("orders")
    .select("id, final_price, created_at")
    .eq("status", "delivered")
    .order("created_at", { ascending: true });

  if (ordersError) {
    throw new Error(ordersError.message);
  }

  // Total revenue
  const totalRevenue = orders.reduce(
    (total, order) => total + order.final_price,
    0,
  );

  // select orders status
  const { data: ordersStatus } = await supabase.from("orders").select("status");

  const statusCount = ordersStatus?.reduce((result, order) => {
    result[order.status] = (result[order.status] ?? 0) + 1;

    return result;
  }, {} as any);

  // Sales chart
  const salesChart = Object.entries(
    orders.reduce(
      (result, order) => {
        const date = new Date(order.created_at).toLocaleDateString("id-ID");

        result[date] = (result[date] ?? 0) + order.final_price;

        return result;
      },
      {} as Record<string, number>,
    ),
  ).map(([date, revenue]) => ({
    date,
    revenue,
  }));

  return {
    summary: {
      products: productCount ?? 0,
      users: userCount ?? 0,
      orders: orders.length,
      revenue: totalRevenue,
    },
    ordersStatus: statusCount,
    salesChart,
  };
};
