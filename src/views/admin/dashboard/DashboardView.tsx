"use client";
import SalesChart from "@/components/ui/SalesChart";
import Subtitle from "@/components/utils/Subtitle";
import Title from "@/components/utils/Title";
import { Package, ShoppingCart, Users, Wallet } from "lucide-react";
import React from "react";

type SalesChartProps = {
  date: string;
  revenue: number;
};

type SummaryProps = {
  products: number;
  users: number;
  orders: number;
  revenue: number;
};

type OrderStatusProps = {
  pending?: number;
  paid?: number;
  processing?: number;
  delivered?: number;
  canceled?: number;
};

function DashboardView({
  salesChart,
  summary,
  orderStatus,
}: {
  salesChart: SalesChartProps[];
  summary: SummaryProps;
  orderStatus: OrderStatusProps;
}) {
  const statuses = [
    { label: "Pending", value: orderStatus.pending ?? 0 },
    { label: "Paid", value: orderStatus.paid ?? 0 },
    { label: "Processing", value: orderStatus.processing ?? 0 },
    { label: "Delivered", value: orderStatus.delivered ?? 0 },
    { label: "Canceled", value: orderStatus.canceled ?? 0 },
  ];

  const formatPrice = (price: number) => {
    return price.toLocaleString("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    });
  };
  return (
    <div className="w-full p-2">
      {/* Header */}
      <div className="mb-5">
        <Title text="Dashboard" className="mb-5" />
        <div className="mb-3 flex gap-4">
          <Subtitle text={`Ringkasan aktivitas toko`} />
        </div>

        <div className="w-full border-b border-green-600" />
      </div>
      {/* summary cards */}

      {/* produk */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-10">
        {/* Produk */}
        <div className="rounded-sm border bg-white p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500">Produk</p>
              <p className="mt-2 text-2xl font-bold">{summary.products}</p>
              <p className="mt-1 text-xs text-gray-500">Produk aktif</p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-green-200 bg-green-50">
              <Package className="h-5 w-5 text-green-600" />
            </div>
          </div>
        </div>

        {/* Pengguna */}
        <div className="rounded-sm border bg-white p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500">Pengguna</p>
              <p className="mt-2 text-2xl font-bold">{summary.users}</p>
              <p className="mt-1 text-xs text-gray-500">Pengguna terdaftar</p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-green-200 bg-green-50">
              <Users className="h-5 w-5 text-green-600" />
            </div>
          </div>
        </div>

        {/* Pesanan */}
        <div className="rounded-sm border bg-white p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500">Pesanan</p>
              <p className="mt-2 text-2xl font-bold">{summary.orders}</p>
              <p className="mt-1 text-xs text-gray-500">Total pesanan</p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-green-200 bg-green-50">
              <ShoppingCart className="h-5 w-5 text-green-600" />
            </div>
          </div>
        </div>

        {/* Pendapatan */}
        <div className="rounded-sm border bg-white p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500">Pendapatan</p>
              <p className="mt-2 text-2xl font-bold">
                {formatPrice(summary.revenue)}
              </p>
              <p className="mt-1 text-xs text-gray-500">Total pendapatan</p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-green-200 bg-green-50">
              <Wallet className="h-5 w-5 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* chart & status pesanan */}
      <div className="flex gap-4">
        {/* chart */}
        <div className="flex-2 p-4 border rounded-sm bg-white">
          <p className="text-sm text-gray-500">Penjualan</p>
          <SalesChart salesChart={salesChart} />
        </div>
        {/* status pesanan */}
        <div className="flex-1 rounded-sm border bg-white p-4">
          <p className="mb-5 text-sm text-gray-500">Status pesanan</p>

          <div className="space-y-3">
            {statuses.map((status) => (
              <div
                key={status.label}
                className="flex items-center justify-between"
              >
                <p>{status.label}</p>
                <p className="font-semibold">{status.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardView;
