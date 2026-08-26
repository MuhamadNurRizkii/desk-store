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

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { SquarePen, Trash2, Trash2Icon } from "lucide-react";
import { useRouter } from "next/navigation";
import { deleteProductById } from "@/app/admin/products/actions";
import toast from "react-hot-toast";
import { Badge } from "../ui/badge";
import { Spinner } from "../ui/spinner";

function TableProducts({ products }: { products: any }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleDelete = async (id: number) => {
    setLoading(true);
    try {
      const { success, message } = await deleteProductById(id);

      console.log({ success, message });

      if (success) {
        toast.success(message);

        setOpen(false);
        router.refresh();
      } else {
        toast.error(message);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Produk</TableHead>
          <TableHead>Kategori</TableHead>
          <TableHead>Harga</TableHead>
          <TableHead>Stock</TableHead>
          <TableHead>Status</TableHead>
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
              {product.is_active ? (
                <Badge className="bg-green-600">Aktif</Badge>
              ) : (
                <Badge className="bg-red-600">Nonaktif</Badge>
              )}
            </TableCell>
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

                <AlertDialog open={open} onOpenChange={setOpen}>
                  <AlertDialogTrigger
                    render={
                      <Button
                        size="icon"
                        onClick={() => setOpen(true)}
                        variant="destructive"
                        className="cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    }
                  />
                  <AlertDialogContent size="sm">
                    <AlertDialogHeader>
                      <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
                        <Trash2Icon />
                      </AlertDialogMedia>
                      <AlertDialogTitle>Hapus Produk?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Produk ini akan dihapus secara permanen dan tidak dapat
                        dikembalikan. Apakah Anda yakin ingin melanjutkan?
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel variant="outline">
                        Batal
                      </AlertDialogCancel>
                      <AlertDialogAction
                        variant="destructive"
                        onClick={() => handleDelete(product.id)}
                      >
                        {loading ? <Spinner /> : "Hapus Produk"}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default TableProducts;
