"use client";

import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from "next/link";
import { Eye } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";

type Order = {
  id: number;
  created_at: string;
  final_price: number;
  status: string;
  customers: {
    fullname: string;
  }[];
  payments: {
    method: string;
  }[];
};

function TableOrders({ orders }: { orders: Order[] }) {
  const router = useRouter();
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };
  const formatPrice = (price: number) => {
    return price.toLocaleString("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    });
  };
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Order ID</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead>Tanggal</TableHead>
          <TableHead>Total</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Metode Pembayaran</TableHead>
          <TableHead>Aksi</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order: any) => (
          <TableRow key={order.id}>
            <TableCell>#{order.id}</TableCell>
            <TableCell>{order.customers.fullname}</TableCell>
            <TableCell>{formatDate(order.created_at)}</TableCell>
            <TableCell>{formatPrice(order.final_price)}</TableCell>
            <TableCell>{order.status}</TableCell>
            <TableCell>{order.payments.method}</TableCell>
            <TableCell>
              <Button
                size="icon"
                onClick={() => router.push(`/admin/orders/edit/${order.id}`)}
                className="bg-green-600 hover:bg-green-500 cursor-pointer"
              >
                <Eye className="w-4 h-4" />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default TableOrders;
