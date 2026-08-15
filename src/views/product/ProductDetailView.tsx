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

function ProductDetailView({ product }: { product: ProductType }) {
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
    router.push(
      `/carts/checkout?mode=buy-now&product=${product.id}&quantity=${qty}`,
    );
  };

  return (
    <div className="w-full px-6 py-10">
      <div className="max-w-5xl p-2 mx-auto flex border rounded-sm gap-4">
        {/* image */}
        <div className="flex-1 p-2 aspect-square overflow-hidden">
          <img
            src={product.product_url}
            alt={product.product_name}
            className="w-full h-full object-cover"
          />
        </div>
        {/* desc product */}
        <div className="flex-2 p-2">
          <h1 className="text-xl font-bold mb-3">{product.product_name}</h1>

          <p className="text-2xl font-bold mb-6">
            Rp {product.price.toLocaleString("id-ID")}
          </p>
          <p className="font-semibold border-b border-green-600 mb-3">
            Deskripsi
          </p>
          <p className="text-base">{product.description}</p>
        </div>
        {/* jumalh & quantity */}
        <div className="flex-1 border rounded-sm p-2">
          <p className="text-lg mb-3 font-bold">Atur jumlah</p>
          <div className="flex w-fit items-center mb-2 overflow-hidden rounded-md border bg-white">
            <button
              type="button"
              onClick={minQty}
              disabled={qty === 1}
              className="flex h-10 w-10 items-center justify-center text-lg font-medium transition hover:bg-gray-100 active:bg-gray-200"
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
              className="flex h-10 w-10 items-center justify-center text-lg font-medium transition hover:bg-gray-100 active:bg-gray-200"
            >
              +
            </button>
          </div>
          <p className="mb-8">
            Stok: <span className="font-semibold">{product.stock}</span>
          </p>
          {/* subtotal */}
          <div className="mb-3">
            <div className="flex items-center justify-between">
              <p>Subtotal: </p>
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
              className={
                "text-green-600 hover:text-green-600 border-green-600 cursor-pointer"
              }
            >
              + Keranjang
            </Button>
            <Button
              className={"bg-green-600 hover:bg-green-400 cursor-pointer"}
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
