import { createClient } from "@/lib/supabase/server";

type Order = {
  id: number;
  created_at: string;
  final_price: number;
  status: string;
  customers: {
    fullname: string;
  };
  payments: {
    method: string;
  };
};

const ITEM_PER_PAGE = 5;

export const getOrders = async (page: number = 1, status?: string) => {
  const supabase = await createClient();

  //   set from & to
  const from = (page - 1) * ITEM_PER_PAGE;
  const to = from + ITEM_PER_PAGE - 1;

  let query = supabase.from("orders").select(
    `
    id,
    customers:users(fullname),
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
