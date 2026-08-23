"use client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import Subtitle from "@/components/utils/Subtitle";
import Title from "@/components/utils/Title";
import React, { useState } from "react";

const CATEGORIES = [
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

function ProductAddView() {
  const [categoryId, setCategoryId] = useState(null);
  return (
    <div className="w-full p-2">
      {/* header */}
      <div className="mb-5">
        <Title text="Tambah Produk" className="mb-5" />
        <Subtitle text="Tambah Produk ke DeskStore" className="mb-3" />
        <div className="w-full border-b border-green-600" />
      </div>
      {/* content */}
      <div>
        <form action="">
          <div className="flex gap-4">
            {/* form informasi produk */}
            <div className="flex-1 p-2 border rounded-sm">
              <p className="text-base mb-3">Informasi Produk</p>
              {/* nama produk */}
              <div className="p-2">
                <Label htmlFor="name" className="mb-2">
                  nama Produk
                </Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="ex: Laptop"
                  autoComplete="off"
                  required
                />
              </div>
              {/* kategori produk */}
              <div className="p-2">
                <Label htmlFor="category" className="mb-2">
                  Kategori
                </Label>
                <Select
                  value={categoryId}
                  onValueChange={setCategoryId}
                  items={CATEGORIES}
                >
                  <SelectTrigger className="w-45">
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
              {/* deskripsi produk */}
              <div className="p-2">
                <Label htmlFor="description" className="mb-2">
                  nama Produk
                </Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Deskripsi Produk"
                />
              </div>
            </div>

            <div className="flex-1 flex flex-col gap-2">
              {/* form foto produk */}
              <div className="flex-1 p-2 border rounded-sm">
                <p className="text-base mb-3">Foto Produk</p>
              </div>
              {/* form harga dan stok */}
              <div className="flex-1 p-2 border rounded-sm">
                <p className="text-base mb-3">Harga & Stok</p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductAddView;
