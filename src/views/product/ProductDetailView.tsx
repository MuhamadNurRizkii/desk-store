"use client";

import { addToCart } from "@/app/(store)/product/actions";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

type ProductType = {
  id: number;
  category_id: number;
  product_name: string;
  price: number;
  stock: number;
  product_url: string;
  description: string;
  created_at: string;
};

function ProductDetailView({
  product,
  user,
}: {
  product: ProductType;
  user: any;
}) {
  const [qty, setQty] = useState<number>(1);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const addQty = () => {
    if (qty >= product.stock) return;

    setQty(qty + 1);
  };

  const minQty = () => {
    if (qty <= 1) {
      return;
    }
    setQty(qty - 1);
  };

  const handleAddToCart = async () => {
    try {
      setLoading(true);
      const result = await addToCart({ product_id: product.id, qty: qty });
      console.log(result);

      if (result.success) {
        toast.success(result.message, {
          duration: 1000,
        });
        setTimeout(() => {
          router.refresh();
        }, 1200);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const subtotal = product.price * qty;

  const handleCheckout = () => {
    if (!user) {
      router.push("/auth/login");
    } else {
      router.push(
        `/carts/checkout?mode=buy-now&product=${product.id}&quantity=${qty}`,
      );
    }
  };

  return (
    <div className="w-full px-4 py-6 sm:px-6 sm:py-10">
      <div className="max-w-5xl p-4 mx-auto flex flex-col md:flex-row border rounded-lg gap-6 bg-white shadow-sm">
        {/* image */}
        <div className="w-full md:w-1/3 aspect-square max-w-sm mx-auto md:mx-0 shrink-0 overflow-hidden rounded-md border">
          <img
            src={product.product_url}
            alt={product.product_name}
            className="w-full h-full object-cover"
          />
        </div>
        {/* desc product */}
        <div className="flex-1 min-w-0 py-2">
          <h1 className="text-xl sm:text-2xl font-bold mb-3">
            {product.product_name}
          </h1>

          <p className="text-2xl font-bold mb-6 text-green-600">
            Rp {product.price.toLocaleString("id-ID")}
          </p>
          <p className="font-semibold border-b border-green-600 mb-3">
            Deskripsi
          </p>
          <p className="text-base text-gray-700 leading-relaxed">
            {product.description}
          </p>
        </div>
        {/* jumalh & quantity */}
        <div className="w-full md:w-72 shrink-0 border rounded-lg p-4 bg-gray-50/50 h-fit">
          <p className="text-lg mb-3 font-bold">Atur jumlah</p>
          <div className="flex w-fit items-center mb-2 overflow-hidden rounded-md border bg-white">
            <button
              type="button"
              onClick={minQty}
              disabled={qty === 1}
              className="flex h-10 w-10 items-center justify-center text-lg font-medium transition hover:bg-gray-100 active:bg-gray-200 disabled:opacity-50"
            >
              -
            </button>

            <p className="flex h-10 min-w-10 items-center justify-center border-x px-3 font-medium">
              {qty}
            </p>

            <button
              type="button"
              onClick={addQty}
              disabled={qty >= product.stock}
              className="flex h-10 w-10 items-center justify-center text-lg font-medium transition hover:bg-gray-100 active:bg-gray-200 disabled:opacity-50"
            >
              +
            </button>
          </div>
          <p className="mb-8 text-sm text-gray-600">
            Stok:{" "}
            <span className="font-semibold text-gray-900">{product.stock}</span>
          </p>
          {/* subtotal */}
          <div className="mb-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">Subtotal: </p>
              <p className="text-lg font-semibold text-green-600">
                {subtotal.toLocaleString("id-ID", {
                  style: "currency",
                  currency: "IDR",
                  minimumFractionDigits: 0,
                })}
              </p>
            </div>
          </div>
          {/* button add to cart & beli langsung */}
          <div className="flex gap-2 items-center">
            <Button
              variant={"outline"}
              onClick={handleAddToCart}
              disabled={loading}
              className="flex-1 text-green-600 hover:text-green-600 border-green-600 cursor-pointer text-xs sm:text-sm"
            >
              + Keranjang
            </Button>
            <Button
              className="flex-1 bg-green-600 hover:bg-green-500 cursor-pointer text-white text-xs sm:text-sm"
              onClick={handleCheckout}
            >
              Beli Sekarang
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailView;
