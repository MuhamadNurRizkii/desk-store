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
    <div className="w-full">
      {/* header */}
      <div className="mb-5">
        <Title text="Detail Order" className="mb-2 sm:mb-5" />
        <div className="mb-3 flex flex-wrap items-center gap-2 sm:gap-4">
          <Subtitle text={`Order #${id}`} />
          <Badge className={`${statusStyles[order.status]} capitalize`}>{order?.status}</Badge>
        </div>

        <div className="w-full border-b border-green-600" />
      </div>
      {/* content */}
      <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
        {/* customer & pembayaran */}
        <div className="w-full lg:flex-1 flex flex-col gap-4 border rounded-sm p-3 sm:p-4 bg-white">
          {/* customer */}
          <div className="border-b pb-3">
            <h2 className="mb-2 text-base sm:text-lg font-semibold text-gray-800">Customer</h2>
            <p className="text-sm text-gray-600">
              <span className="font-medium text-gray-800">Nama:</span> {order?.customer?.fullname || "-"}
            </p>
          </div>
          {/* pembayaran */}
          <div className="border-b pb-3">
            <h2 className="mb-2 text-base sm:text-lg font-semibold text-gray-800">Pembayaran</h2>
            <p className="text-sm text-gray-600">
              <span className="font-medium text-gray-800">Metode:</span> {order?.payment?.method || "-"}
            </p>
          </div>
          {/* alamat */}
          <div>
            <h2 className="mb-2 text-base sm:text-lg font-semibold text-gray-800">
              Alamat Pengiriman
            </h2>
            <p className="text-sm text-gray-600 break-words">{order?.shipping_address || "-"}</p>
          </div>
        </div>
        {/* Product */}
        <div className="w-full lg:flex-1 border rounded-sm p-3 sm:p-4 bg-white">
          <h2 className="mb-4 text-base sm:text-lg border-b pb-2 font-semibold text-gray-800">Produk</h2>
          {/* detail produk */}
          <div className="space-y-4 mb-4">
            {order?.orderItems.map((item) => (
              <div key={item.id} className="pb-3 border-b last:border-0 last:pb-0">
                <div className="flex gap-3 items-start">
                  {/* image */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 overflow-hidden rounded-md border bg-gray-50">
                    <img
                      src={item.product?.product_url}
                      alt={item.product?.product_name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {/* text */}
                  <div className="flex flex-col min-w-0 flex-1">
                    <p className="text-sm font-medium mb-1 truncate sm:whitespace-normal">
                      {item.product?.product_name} x {item.quantity}
                    </p>
                    <p className="text-xs text-gray-500 mb-1">
                      {formatPrice(item.product?.price)}/item
                    </p>
                    <p className="text-xs text-gray-700">
                      <span className="font-semibold">subtotal:</span>{" "}
                      {formatPrice(item.subtotal)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="border-b" />
          {/* subtotal, tax, final_price */}
          <div className="mt-4 space-y-1.5">
            <p className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal:</span>{" "}
              <span className="font-medium">{formatPrice(Number(order?.total_price))}</span>
            </p>
            <p className="flex justify-between text-sm">
              <span className="text-gray-600">Pajak:</span>{" "}
              <span className="font-medium">{formatPrice(Number(order?.tax))}</span>
            </p>
            <p className="flex justify-between text-sm font-semibold text-gray-900 border-t pt-2 mt-2">
              <span>Total Harga:</span>{" "}
              <span className="text-green-600">{formatPrice(Number(order?.final_price))}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetailOrderView;
