"use client";
import PaginationTable from "@/components/admin/PaginationTable";
import TableOrders from "@/components/admin/TableOrders";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Subtitle from "@/components/utils/Subtitle";
import Title from "@/components/utils/Title";
import { Plus, Search } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";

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

function OrdersView({
  orders,
  totalPages,
  currentPage,
}: {
  orders: Order[];
  totalPages: number;
  currentPage: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // handle filter order by status
  const handleStatusChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    const status = value.trim();

    if (status === "") {
      params.delete("status");
    } else {
      params.set("status", status);
      params.delete("search");
    }

    // ketika filter berubah, kembali ke halaman 1
    params.delete("page");

    router.push(`${pathname}?${params.toString()}`);
  };

  // handle  search customer
  const handleSearchChange = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const params = new URLSearchParams(searchParams.toString());
    const form = e.currentTarget;
    const formData = new FormData(form);

    const search = (formData.get("search") as string).trim();

    if (search.trim() === "") {
      params.delete("search");
    } else {
      params.set("search", search);
      params.delete("status");
    }

    params.delete("page");

    router.push(`${pathname}?${params.toString()}`);
  };
  return (
    <div className="w-full p-2">
      {/* header */}
      <div className="mb-5">
        <Title text="Daftar Produk" className="mb-5" />
        <Subtitle text="Kelola Semua Produk DeskStore" className="mb-3" />
        <div className="w-full border-b border-green-600" />
      </div>

      {/* serach & filters */}
      <div className="flex max-md:flex-col max-md:gap-2 max-md:border-0 gap-4 border p-2 rounded-sm mb-5">
        <form onSubmit={handleSearchChange} className="relative">
          <Search className="absolute w-6 h-6 left-1 top-1.5 text-gray-300" />
          <Input
            className="border px-8 max-w-md focus-visible:ring-0 focus-visible:border-green-600"
            type="text"
            placeholder="Cari order/customer"
            name="search"
            autoComplete="off"
          />
          <Button type="submit" className={"hidden"}>
            cari
          </Button>
        </form>
        <div>
          <Select
            items={STATUS}
            onValueChange={(val) => handleStatusChange(String(val))}
          >
            <SelectTrigger className="max-md:w-full w-45">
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
        </div>
      </div>
      {/* content */}
      <TableOrders orders={orders} />
      <PaginationTable totalPages={totalPages} currentPage={currentPage} />
    </div>
  );
}

export default OrdersView;
