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
import { Button } from "@/components/ui/button";
import { SquarePen, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

function TableProducts({ products }: { products: any }) {
  const router = useRouter();
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Produk</TableHead>
          <TableHead>Kategori</TableHead>
          <TableHead>Harga</TableHead>
          <TableHead>Stock</TableHead>
          <TableHead>Aksi</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.map((product: any) => (
          <TableRow key={product.id}>
            <TableCell>
              <div className="flex items-center gap-3 min-w-0">
                {/* Image */}
                <div className="w-10 h-10 shrink-0 overflow-hidden rounded-sm border">
                  <img
                    src={product.product_url}
                    alt={product.product_name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Info */}
                <div className="min-w-0">
                  <p className="font-medium text-sm truncate">
                    {product.product_name}
                  </p>
                </div>
              </div>
            </TableCell>

            <TableCell>{product.categories.category_name ?? "-"}</TableCell>

            <TableCell className="font-medium">
              {product.price.toLocaleString("id-ID", {
                style: "currency",
                currency: "IDR",
                minimumFractionDigits: 0,
              })}
            </TableCell>

            <TableCell>{product.stock}</TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <Button
                  size="icon"
                  onClick={() =>
                    router.push(`/admin/products/edit/${product.id}`)
                  }
                  className="bg-green-600 hover:bg-green-500 cursor-pointer"
                >
                  <SquarePen className="w-4 h-4" />
                </Button>

                <Button
                  size="icon"
                  variant="destructive"
                  className="cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default TableProducts;
