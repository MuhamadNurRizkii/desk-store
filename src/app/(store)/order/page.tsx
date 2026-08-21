import { createClient } from "@/lib/supabase/server";
import OrderView from "@/views/order/OrderView";
import { redirect } from "next/navigation";
import React from "react";
import { getPaymentMethod } from "../product/actions";

async function Orderpage() {
  // ambil data user
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  const payments = await getPaymentMethod();

  if (!payments.success) {
    console.log(payments.message);
  }

  return <OrderView payments={payments.data ?? []} userId={user.id} />;
}

export default Orderpage;
