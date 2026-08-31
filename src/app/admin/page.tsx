import DashboardView from "@/views/admin/dashboard/DashboardView";
import React from "react";
import { Toaster } from "react-hot-toast";

function page() {
  return (
    <>
      <Toaster />
      <DashboardView />
    </>
  );
}

export default page;
