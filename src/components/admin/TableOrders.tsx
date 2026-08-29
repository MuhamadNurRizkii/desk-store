"use client";

import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from "next/link";
import { Check, Eye, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { updateStatus } from "@/app/admin/orders/actions";
import toast from "react-hot-toast";
import { Spinner } from "../ui/spinner";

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

const statusStyles: any = {
  pending: "bg-amber-100 text-amber-700",
  paid: "bg-green-100 text-green-700",
  processing: "bg-blue-100 text-blue-700",
  shipped: "bg-purple-100 text-purple-700",
  delivered: "bg-emerald-100 text-emerald-700",
  canceled: "bg-red-100 text-red-700",
};

const STATUS = [
  {
    value: "",
    label: "Semua",
  },
  {
    value: "pending",
    label: "Pending",
  },
  {
    value: "paid",
    label: "Paid",
  },
  {
    value: "processing",
    label: "Processing",
  },
  {
    value: "shipped",
    label: "Shipped",
  },
  {
    value: "delivered",
    label: "Delivered",
  },
  {
    value: "canceled",
    label: "Canceled",
  },
];

function TableOrders({ orders }: { orders: Order[] }) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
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

  const handleUpdateStatus = async () => {
    if (!editingId) {
      return;
    }

    if (selectedStatus.trim() === "") {
      return;
    }
    setLoading(true);
    try {
      const { success, message } = await updateStatus(
        editingId,
        selectedStatus,
      );

      if (success) {
        toast.success(message, {
          duration: 1000,
        });
        setEditingId(null);
        setSelectedStatus("");
        setTimeout(() => {
          router.refresh();
        }, 1000);
      } else {
        toast.error(message);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  console.log(editingId, selectedStatus);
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
            <TableCell>
              {editingId === order.id ? (
                <div className="flex gap-1">
                  <Select
                    items={STATUS}
                    value={selectedStatus}
                    onValueChange={(val) => setSelectedStatus(String(val))}
                  >
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {STATUS.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  <Button
                    size={"icon"}
                    onClick={handleUpdateStatus}
                    disabled={loading}
                    className="bg-green-600 hover:bg-green-500 cursor-pointer"
                  >
                    {loading ? <Spinner /> : <Check className="w-4 h-4" />}
                  </Button>
                  <Button
                    size={"icon"}
                    className="bg-red-600 hover:bg-red-500 cursor-pointer"
                    onClick={() => setEditingId(null)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <Badge
                  onClick={() => {
                    setEditingId(order.id);
                    setSelectedStatus(order.status);
                  }}
                  className={`${statusStyles[order.status]} cursor-pointer`}
                >
                  {order.status}
                </Badge>
              )}
            </TableCell>
            <TableCell>{order.payments.method}</TableCell>
            <TableCell>
              <Button
                size="icon"
                onClick={() => router.push(`/admin/orders/detail/${order.id}`)}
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
