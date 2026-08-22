import React from "react";
import { Badge } from "./ui/badge";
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

function OrderCard({ orders }: { orders: Order[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {orders.map((order) => (
        <div
          key={order.id}
          className="rounded-xl border bg-white p-5 shadow-sm transition hover:border-green-600  hover:shadow-sm"
        >
          {/* Header */}
          <div className="flex items-start justify-between pb-4 border-b">
            <div>
              <h2 className="font-semibold text-base">Order #{order.id}</h2>

              <p className="text-xs text-gray-500 mt-1">
                {new Date(order.created_at).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>

            <Badge
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                order.status === "delivered"
                  ? "bg-green-100 text-green-700"
                  : order.status === "pending"
                    ? "bg-yellow-100 text-yellow-700"
                    : order.status === "cancelled"
                      ? "bg-red-100 text-red-700"
                      : "bg-gray-100 text-gray-600"
              }`}
            >
              {order.status}
            </Badge>
          </div>

          {/* Items */}
          <div className="py-4 space-y-4">
            {order.order_items.map((orderItem) => (
              <div key={orderItem.id} className="flex gap-3">
                {/* Image */}
                <div className="w-16 h-16 shrink-0 overflow-hidden rounded-lg border bg-gray-50">
                  <img
                    src={orderItem.products.product_url}
                    alt={orderItem.products.product_name}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Product info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium line-clamp-2">
                    {orderItem.products.product_name}
                  </p>

                  <div className="flex items-center justify-between gap-2 mt-2">
                    <p className="text-xs text-gray-500">
                      {orderItem.quantity} ×{" "}
                      {orderItem.products.price.toLocaleString("id-ID", {
                        style: "currency",
                        currency: "IDR",
                        minimumFractionDigits: 0,
                      })}
                    </p>

                    <p className="text-sm font-medium whitespace-nowrap">
                      {orderItem.subtotal.toLocaleString("id-ID", {
                        style: "currency",
                        currency: "IDR",
                        minimumFractionDigits: 0,
                      })}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="border-t pt-4 space-y-2">
            {/* Tax */}
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Tax</span>

              <span>
                {order.tax.toLocaleString("id-ID", {
                  style: "currency",
                  currency: "IDR",
                  minimumFractionDigits: 0,
                })}
              </span>
            </div>

            {/* Total */}
            <div className="flex items-center justify-between pt-2">
              <span className="font-semibold">Total</span>

              <span className="text-lg font-bold">
                {order.final_price.toLocaleString("id-ID", {
                  style: "currency",
                  currency: "IDR",
                  minimumFractionDigits: 0,
                })}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default OrderCard;
