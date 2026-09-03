import DashboardView from "@/views/admin/dashboard/DashboardView";
import React from "react";
import { Toaster } from "react-hot-toast";
import { getDashboardData } from "./actions";

async function page() {
  const result = await getDashboardData();

  if (!result) {
    console.log("Terjadi kesalahan");
  }

  return (
    <>
      <Toaster />
      <DashboardView
        salesChart={result.salesChart ?? []}
        summary={result.summary}
        orderStatus={result.ordersStatus}
      />
    </>
  );
}

export default page;
