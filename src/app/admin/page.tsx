import DashboardView from "@/views/admin/dashboard/DashboardView";
import React from "react";
import { Toaster } from "react-hot-toast";
import { getDashboardData } from "./actions";

async function page() {
  const result = await getDashboardData();

  if (!result) {
    console.log("Terjadi kesalahan");
  }

  console.log(JSON.stringify(result, null, 2));
  return (
    <>
      <Toaster />
      <DashboardView salesChart={result.salesChart ?? []} />
    </>
  );
}

export default page;
