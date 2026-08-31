import DetailOrderView from "@/views/admin/orders/DetailOrderView";
import React from "react";
import { Toaster } from "react-hot-toast";
import { getOrderById } from "../../actions";

async function page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const { success, order, message } = await getOrderById(Number(id));
  console.log(id);

  if (!success || !order) {
    return (
      <>
        <Toaster />
        <div className="text-center text-2xl font-semibold text-green-600">
          {"Order tidak ditemukan"}
        </div>
      </>
    );
  }
  return (
    <>
      <Toaster />
      <DetailOrderView id={Number(id)} order={order} />
    </>
  );
}

export default page;
