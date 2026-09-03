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
    <Table className="min-w-[700px]">
      <TableHeader>
        <TableRow>
          <TableHead className="w-[250px]">Produk</TableHead>
          <TableHead>Kategori</TableHead>
          <TableHead>Harga</TableHead>
          <TableHead>Stock</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="w-[100px]">Aksi</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.map((product: any) => (
          <TableRow key={product.id}>
            <TableCell>
              <div className="flex items-center gap-3 min-w-0 max-w-[250px]">
                {/* Image */}
                <div className="w-10 h-10 shrink-0 overflow-hidden rounded-sm border bg-gray-50">
                  <img
                    src={product.product_url}
                    alt={product.product_name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Info */}
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-sm truncate" title={product.product_name}>
                    {product.product_name}
                  </p>
                </div>
              </div>
            </TableCell>

            <TableCell className="whitespace-nowrap capitalize">
              {product.categories?.category_name ?? "-"}
            </TableCell>

            <TableCell className="font-medium whitespace-nowrap">
              {product.price.toLocaleString("id-ID", {
                style: "currency",
                currency: "IDR",
                minimumFractionDigits: 0,
              })}
            </TableCell>

            <TableCell className="whitespace-nowrap">{product.stock}</TableCell>
            <TableCell className="whitespace-nowrap">
              {product.is_active ? (
                <Badge className="bg-green-600">Aktif</Badge>
              ) : (
                <Badge className="bg-red-600">Nonaktif</Badge>
              )}
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-1.5 shrink-0">
                <Button
                  size="icon"
                  onClick={() =>
                    router.push(`/admin/products/edit/${product.id}`)
                  }
                  className="h-8 w-8 bg-green-600 hover:bg-green-500 cursor-pointer"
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
                        className="h-8 w-8 cursor-pointer"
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
