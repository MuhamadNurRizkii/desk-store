"use client";
import { getOrder } from "@/app/(store)/order/actions";
import OrderEmpty from "@/components/OrderEmpty";
import OrderCard from "@/components/OrderCard";
import { Button } from "@/components/ui/button";

import React, { useEffect, useState } from "react";

type Payment = {
  id: number;
  method: string;
}[];

type Order = {
  id: number;
  created_at: string;
  tax: number;
  final_price: number;
  status: string;
  payment_method_id: number;
  order_items: {
    id: number;
    products: {
      price: number;
      product_url: string;
      product_name: string;
    };
    quantity: number;
    subtotal: number;
  }[];
};

const STATUS = [
  {
    id: 1,
    name: "semua",
  },
  {
    id: 2,
    name: "pending",
  },
  {
    id: 3,
    name: "paid",
  },
  {
    id: 4,
    name: "processing",
  },
  {
    id: 5,
    name: "shipped",
  },
  {
    id: 6,
    name: "delivered",
  },
  {
    id: 7,
    name: "canceled",
  },
];

function OrderView({
  payments,
  userId,
}: {
  payments: Payment;
  userId: string;
}) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      const result = await getOrder(userId);

      if (!result.success) {
        console.log(result.message);
      }

      setOrders(result.data);
      console.log(JSON.stringify(result.data, null, 2));
      setLoading(false);
    };

    fetchOrders();
  }, [userId]);
  console.log(orders);

  return (
    <div className="px-6 py-10">
      <h1 className="text-2xl font-bold mb-5">Pesanan Saya</h1>
      <div className="w-full border-b border-green-600 mb-5" />
      {/* menu status */}
      <div className="flex gap-2 mb-5">
        {STATUS.map((status: { id: number; name: string }) => (
          <Button
            key={status.id}
            className={
              "text-xs hover:border-green-600 hover:bg-green-100 cursor-pointer"
            }
            variant={"outline"}
          >
            {status.name}
          </Button>
        ))}
      </div>

      {/* orders */}
      {orders.length === 0 ? <OrderEmpty /> : <OrderCard orders={orders} />}
    </div>
  );
}

export default OrderView;
