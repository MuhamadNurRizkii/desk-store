import OrdersView from "@/views/admin/orders/OrdersView";
import React from "react";
import { Toaster } from "react-hot-toast";
import { getOrders } from "./actions";

type Props = {
  searchParams: Promise<{
    page?: string;
  }>;
};

async function Orderspage({ searchParams }: Props) {
  const { page } = await searchParams;
  const currentPage = Number(page) || 1;

  const { orders, totalPages } = await getOrders(currentPage);

  return (
    <>
      <Toaster />
      <OrdersView orders={orders ?? []} />
    </>
  );
}

export default Orderspage;
