"use client";
import { insertProduct } from "@/app/admin/products/add/actions";
import { updateProductById } from "@/app/admin/products/edit/actions";
import { Button } from "@/components/ui/button";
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
import { X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

type ProductProps = {
  id: number;
  category_id: number;
  product_name: string;
  price: number;
  stock: number;
  description: string;
  product_url: string;
};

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

function ProductEditView({
  product,
  id,
}: {
  product: ProductProps | null;
  id: number;
}) {
  console.log(product);
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  // user ref file
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setImage(file);

    // Buat URL sementara untuk preview
    const previewUrl = URL.createObjectURL(file);
    setPreview(previewUrl);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name") as string,
      category: categoryId,
      description: formData.get("description") as string,
      productImage: image,
      price: Number(formData.get("price")),
      stock: Number(formData.get("stok")),
    };

    const { success, message } = await updateProductById(id, data);

    if (success) {
      toast.success(message);

      console.log(data);
      form.reset();
      setCategoryId(null);
      setImage(null);
      setPreview(null);

      router.push("/admin/products");
    } else {
      toast.error(message);
    }

    setLoading(false);
  };

  console.log(image);

  useEffect(() => {
    if (product) {
      setPreview(product.product_url);
      setCategoryId(product.category_id);
      setImage(null);
    }
  }, [product?.id]);

  return (
    <div className="w-full">
      {/* header */}
      <div className="mb-5">
        <Title text="Edit Produk" className="mb-2 sm:mb-5" />
        <Subtitle text="Edit Produk DeskStore" className="mb-3" />
        <div className="w-full border-b border-green-600" />
      </div>
      {/* content */}
      <div>
        <form action="" onSubmit={handleSubmit}>
          <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
            {/* form informasi produk */}
            <div className="w-full lg:flex-1 p-3 sm:p-4 border rounded-sm bg-white space-y-4">
              <p className="text-base font-semibold border-b pb-2">Informasi Produk</p>
              {/* nama produk */}
              <div>
                <Label htmlFor="name" className="mb-2 block">
                  Nama Produk
                </Label>
                <Input
                  id="name"
                  name="name"
                  defaultValue={product?.product_name}
                  placeholder="ex: Laptop"
                  autoComplete="off"
                  required
                />
              </div>
              {/* kategori produk */}
              <div>
                <Label htmlFor="category" className="mb-2 block">
                  Kategori
                </Label>
                <Select
                  value={categoryId}
                  onValueChange={setCategoryId}
                  items={CATEGORIES}
                  required
                >
                  <SelectTrigger className="w-full">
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
              <div>
                <Label htmlFor="description" className="mb-2 block">
                  Deskripsi Produk
                </Label>
                <Textarea
                  id="description"
                  defaultValue={product?.description}
                  name="description"
                  placeholder="Deskripsi Produk"
                  className="min-h-[120px]"
                  required
                />
              </div>
            </div>

            <div className="w-full lg:flex-1 flex flex-col gap-4">
              {/* form foto produk */}
              <div className="p-3 sm:p-4 border rounded-sm bg-white">
                <p className="text-base font-semibold border-b pb-2 mb-3">Foto Produk</p>
                {/* upload foto */}
                <div className="space-y-4">
                  {/* Preview */}
                  <div className="w-44 sm:w-56 max-w-full relative mx-auto aspect-square rounded-md border overflow-hidden bg-gray-50">
                    {preview ? (
                      <>
                        <img
                          src={preview}
                          alt="Preview foto"
                          className="w-full h-full object-cover"
                        />
                        <X
                          onClick={() => {
                            setPreview(null);
                            setImage(null);

                            if (fileInputRef.current) {
                              fileInputRef.current.value = "";
                            }
                          }}
                          className="w-6 h-6 z-10 top-1 right-1 text-red-600 bg-white/80 rounded-full p-0.5 cursor-pointer absolute shadow-xs"
                        />
                      </>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">
                        Belum ada foto
                      </div>
                    )}
                  </div>
                  <p className="text-center text-xs text-gray-500">Maksimal 2MB</p>

                  {/* Input */}
                  <input
                    ref={fileInputRef}
                    className="hidden"
                    type="file"
                    name="product_image"
                    id="product_image"
                    accept="image/*"
                    onChange={handleFileChange}
                  />

                  {/* Button */}
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full text-sm font-medium cursor-pointer hover:text-green-600 hover:border-green-600"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    {preview ? "Ganti Foto" : "Pilih Foto"}
                  </Button>
                </div>
              </div>
              {/* form harga dan stok */}
              <div className="p-3 sm:p-4 border rounded-sm bg-white space-y-4">
                <p className="text-base font-semibold border-b pb-2">Harga & Stok</p>
                {/* harga */}
                <div>
                  <Label htmlFor="price" className="mb-2 block">
                    Harga
                  </Label>
                  <Input
                    type="number"
                    defaultValue={product?.price}
                    id="price"
                    name="price"
                    placeholder="100000"
                    autoComplete="off"
                    required
                  />
                </div>
                {/* stok */}
                <div>
                  <Label htmlFor="stok" className="mb-2 block">
                    Stok
                  </Label>
                  <Input
                    id="stok"
                    type="number"
                    defaultValue={product?.stock}
                    name="stok"
                    placeholder="100"
                    autoComplete="off"
                    required
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
            <Link
              href={"/admin/products"}
              type="button"
              className={
                "border text-center py-2 px-4 rounded-md font-semibold text-green-600 border-green-600 hover:bg-green-50 transition-colors order-2 sm:order-1"
              }
            >
              Batal
            </Link>
            <Button
              type="submit"
              className={
                "bg-green-600 hover:bg-green-500 cursor-pointer py-2 px-4 h-auto order-1 sm:order-2"
              }
              disabled={loading}
            >
              {loading ? "Loading..." : "Simpan Perubahan"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductEditView;
