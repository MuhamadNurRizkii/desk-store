"use client";
import { Badge } from "@/components/ui/badge";
import Subtitle from "@/components/utils/Subtitle";
import Title from "@/components/utils/Title";
import React from "react";

type Order = {
  id: number;
  created_at: string;
  total_price: number;
  tax: number;
  final_price: number;
  status: string;
  shipping_address: string;
  payment:
    | {
        method: string;
      }[]
    | any;
  customer:
    | {
        fullname: string;
      }[]
    | any;
  orderItems: {
    id: number;
    quantity: number;
    subtotal: number;
    product:
      | {
          id: number;
          product_name: string;
          price: number;
          product_url: string;
        }[]
      | any;
  }[];
};

const statusStyles: any = {
  pending: "bg-amber-100 text-amber-700",
  paid: "bg-green-100 text-green-700",
  processing: "bg-blue-100 text-blue-700",
  shipped: "bg-purple-100 text-purple-700",
  delivered: "bg-emerald-100 text-emerald-700",
  canceled: "bg-red-100 text-red-700",
};

function DetailOrderView({ id, order }: { id: number; order: Order }) {
  const formatPrice = (price: number) => {
    return price.toLocaleString("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    });
  };
  return (
    <div className="w-full p-2">
      {/* header */}
      <div className="mb-5">
        <Title text="Detail Order" className="mb-5" />
        <div className="mb-3 flex gap-4">
          <Subtitle text={`Order #${id}`} />
          <Badge className={statusStyles[order.status]}>{order?.status}</Badge>
        </div>

        <div className="w-full border-b border-green-600" />
      </div>
      {/* content */}
      <div className="flex gap-4">
        {/* customer & pembayaran */}
        <div className="flex flex-1 flex-col gap-2 border rounded-sm">
          {/* customer */}
          <div className="flex-1 p-2 mb-5">
            <h2 className="mb-5 text-lg border-b font-semibold">Customer</h2>
            <p>Nama: {order?.customer.fullname}</p>
          </div>
          {/* pembayaran */}
          <div className="flex-1 p-2 mb-5">
            <h2 className="mb-5 text-lg border-b font-semibold">Pembayaran</h2>
            <p>Metode: {order?.payment.method}</p>
          </div>
          {/* alamat */}
          <div className="flex-1 p-2 mb-5">
            <h2 className="mb-5 text-lg border-b font-semibold">
              Alamat Pengiriman
            </h2>
            <p>{order?.shipping_address}</p>
          </div>
        </div>
        {/* Product */}
        <div className="flex-1 border rounded-sm p-2">
          <h2 className="mb-5 text-lg border-b font-semibold">Produk</h2>
          {/* detail produk */}
          {order?.orderItems.map((item) => (
            <div key={item.id} className="mb-3">
              <div className="flex gap-3">
                {/* image */}
                <div className="w-16 h-16 shrink-0 overflow-hidden rounded-lg border bg-gray-50">
                  <img
                    src={item.product.product_url}
                    alt={item.product.product_name}
                    className="h-full w-full object-cover"
                  />
                </div>
                {/* text */}
                <div className="flex flex-col">
                  <p className="text-sm mb-2">
                    {item.product.product_name} x {item.quantity}
                  </p>
                  <p className="text-xs mb-2">
                    {formatPrice(item.product.price)}/item
                  </p>
                  <p className="text-xs">
                    <span className="font-semibold">subtotal:</span>{" "}
                    {formatPrice(item.subtotal)}
                  </p>
                </div>
              </div>
            </div>
          ))}
          <div className="border-b" />
          {/* subtotal, tax, final_price */}
          <div className="mt-5">
            <p className="flex mb-1 justify-between text-sm">
              <span>subtotal:</span>{" "}
              <span>{formatPrice(Number(order?.total_price))}</span>
            </p>
            <p className="flex mb-1 justify-between text-sm">
              <span>tax:</span> <span>{formatPrice(Number(order?.tax))}</span>
            </p>
            <p className="flex mb-1 justify-between text-sm">
              <span>total price:</span>{" "}
              <span>{formatPrice(Number(order?.final_price))}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetailOrderView;
