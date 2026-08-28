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
    <div className="w-full p-2">
      {/* Header */}
      <div className="mb-5">
        <div className="mb-5 flex justify-between ">
          <Title text="Daftar Produk" />
          <Link
            href={"/admin/products/add"}
            className={
              "bg-green-600 flex gap-1 items-center text-white text-sm px-2 py-1 rounded-sm hover:bg-green-400 cursor-pointer"
            }
          >
            <Plus className="w-4 h-4" /> <span>Tambah Produk</span>
          </Link>
        </div>
        <Subtitle text="Kelola Semua Produk DeskStore" className="mb-3" />
        <div className="w-full border-b border-green-600" />
      </div>
      {/* search & filter */}
      <div className="flex max-md:flex-col max-md:gap-2 max-md:border-0 gap-4 border p-2 rounded-sm mb-5">
        <form onSubmit={handleSearchChange} action="" className="relative">
          <Search className="absolute w-6 h-6 left-1 top-1.5 text-gray-300" />
          <Input
            className="border px-8 max-w-md focus-visible:ring-0 focus-visible:border-green-600"
            type="text"
            placeholder="Cari Produk"
            name="search"
          />
          <Button type="submit" className={"hidden"}>
            cari
          </Button>
        </form>
        <div>
          <Select
            items={CATEGORIES}
            onValueChange={(val) => handleCategoryChange(String(val))}
          >
            <SelectTrigger className="max-md:w-full w-45">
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
