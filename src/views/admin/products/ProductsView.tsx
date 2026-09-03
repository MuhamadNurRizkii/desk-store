"use client";

import { Input } from "@/components/ui/input";
import Subtitle from "@/components/utils/Subtitle";
import Title from "@/components/utils/Title";
import { Plus, Search, SquarePen, Trash2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import React, { useState } from "react";

import TableProducts from "@/components/admin/TableProducts";
import Link from "next/link";
import PaginationProduct from "@/components/admin/PaginationTable";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import PaginationTable from "@/components/admin/PaginationTable";

const CATEGORIES = [
  {
    value: 0,
    label: "semua",
  },
  {
    value: 1,
    label: "keyboard",
  },
  {
    value: 2,
    label: "mouse",
  },
  {
    value: 3,
    label: "deskmat & mousepad",
  },
  {
    value: 4,
    label: "lighting",
  },
  {
    value: 5,
    label: "audio",
  },
  {
    value: 6,
    label: "accessories",
  },
  {
    value: 7,
    label: "cable management",
  },
  {
    value: 8,
    label: "connectivity",
  },
];

type Product = {
  id: number;
  product_name: string;
  category_id: number;
  price: number;
  stock: number;
  description: string;
  product_url: string;
  is_active: boolean;
  categories: {
    id: number;
    category_name: string;
  }[];
};

function ProductsView({
  products,
  totalPages,
  currentPage,
}: {
  products: Product[];
  totalPages: number;
  currentPage: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selectedCategory = Number(searchParams.get("category") ?? 0);

  // handle filter product by category
  const handleCategoryChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    const category = Number(value);

    if (category === 0) {
      params.delete("category");
    } else {
      params.set("category", value);
      params.delete("search");
    }

    // ketika filter berubah, kembali ke halaman 1
    params.delete("page");

    router.push(`${pathname}?${params.toString()}`);
  };

  // handle search product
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
      params.delete("category");
    }

    params.delete("page");

    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-5">
        <div className="mb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <Title text="Daftar Produk" />
          <Link
            href={"/admin/products/add"}
            className={
              "bg-green-600 inline-flex gap-1.5 items-center justify-center text-white text-sm px-3 py-1.5 rounded-sm hover:bg-green-500 transition-colors cursor-pointer w-full sm:w-auto"
            }
          >
            <Plus className="w-4 h-4" /> <span>Tambah Produk</span>
          </Link>
        </div>
        <Subtitle text="Kelola Semua Produk DeskStore" className="mb-3" />
        <div className="w-full border-b border-green-600" />
      </div>
      {/* search & filter */}
      <div className="flex flex-col sm:flex-row gap-3 border p-2 sm:p-3 rounded-sm mb-5 items-stretch sm:items-center">
        <form onSubmit={handleSearchChange} className="relative w-full sm:w-auto flex-1 max-w-md">
          <Search className="absolute w-4 h-4 left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <Input
            className="border pl-9 pr-3 w-full focus-visible:ring-0 focus-visible:border-green-600"
            type="text"
            placeholder="Cari Produk"
            name="search"
            autoComplete="off"
          />
          <Button type="submit" className="hidden">
            cari
          </Button>
        </form>
        <div className="w-full sm:w-auto">
          <Select
            items={CATEGORIES}
            onValueChange={(val) => handleCategoryChange(String(val))}
          >
            <SelectTrigger className="w-full sm:w-45">
              <SelectValue placeholder="Kategori" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {CATEGORIES.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
      {/* Content */}
      <div>
        <TableProducts products={products} />
        <PaginationTable totalPages={totalPages} currentPage={currentPage} />
      </div>
    </div>
  );
}

export default ProductsView;
