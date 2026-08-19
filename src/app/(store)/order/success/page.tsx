import { CheckCircle2, ArrowRight, ShoppingBag } from "lucide-react";
import Link from "next/link";
import React, { use } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import SuccessView from "@/views/success/SuccessView";

type Props = {
  searchParams: Promise<{ orderId?: string }>;
};

async function SuccessPage({ searchParams }: Props) {
  const { orderId } = await searchParams;

  if (!orderId) {
    redirect("/");
  }

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: order, error } = await supabase
    .from("orders")
    .select(
      `
      id,
      total_price,
      final_price,
      payment_methods (
        method
      )
    `,
    )
    .eq("id", Number(orderId))
    .eq("user_id", user?.id)
    .single();

  if (error || !order) {
    redirect("/");
  }
  return <SuccessView order={order} />;
}

export default SuccessPage;
