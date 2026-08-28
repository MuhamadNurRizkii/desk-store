import OrdersView from "@/views/admin/orders/OrdersView";
import React from "react";
import { Toaster } from "react-hot-toast";
import { getOrders } from "./actions";

type Props = {
  searchParams: Promise<{
    page?: string;
    status?: string;
    search?: string;
  }>;
};

async function Orderspage({ searchParams }: Props) {
  const { page, status, search } = await searchParams;
  const currentPage = Number(page) || 1;

  const { orders, totalPages } = await getOrders(currentPage, status, search);

  return (
    <>
      <Toaster />
      <OrdersView
        orders={orders ?? []}
        totalPages={totalPages}
        currentPage={currentPage}
      />
    </>
  );
}

export default Orderspage;
