"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import React, { useMemo, useState } from "react";
import toast from "react-hot-toast";

type Product = {
  id: number;
  price: number;
  stock: number;
  description: string;
  product_url: string;
  product_name: string;
};

type CartItem = {
  id: number;
  products: Product;
  quantity: number;
  product_id: number;
};

type CartItems = CartItem[];

function CartView({ cartItems }: { cartItems: CartItems }) {
  const [selectedItems, setSelectedItems] = useState<number[]>([]);

  const router = useRouter();

  const handleCheckbox = (
    e: React.ChangeEvent<HTMLInputElement>,
    itemId: number,
  ) => {
    if (e.target.checked) {
      setSelectedItems((prev) => [...prev, itemId]);
    } else {
      setSelectedItems((prev) => prev.filter((id) => id !== itemId));
    }
  };

  const total = cartItems
    .filter((item) => selectedItems.includes(item.id))
    .reduce((total, item) => total + item.quantity * item.products.price, 0);

  const handleCheckout = () => {
    if (selectedItems.length === 0) {
      toast.error("pilih minimal 1 produk!");
      return;
    }

    router.push(`/carts/checkout?mode=cart&items=${selectedItems.join(",")}`);
  };
  console.log(selectedItems);
  return (
    <div className="w-full px-4 py-6 sm:px-6 sm:py-10 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-5">Keranjang</h1>
      {/* detail cart */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* cart item */}
        <div className="flex-1 lg:flex-[2]">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 sm:gap-4 rounded-lg border bg-white p-3 sm:p-4 mb-3 shadow-xs"
            >
              {/* Checkbox */}
              <input
                type="checkbox"
                className="h-5 w-5 cursor-pointer accent-green-600 shrink-0"
                checked={selectedItems.includes(item.id)}
                onChange={(e) => handleCheckbox(e, item.id)}
              />

              {/* Product Image */}
              <div className="shrink-0 overflow-hidden rounded-md border w-16 h-16 sm:w-24 sm:h-24">
                <img
                  src={item.products.product_url}
                  alt={item.products.product_name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Product Info */}
              <div className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6">
                <div className="min-w-0">
                  <h2 className="truncate text-sm sm:text-base font-semibold">
                    {item.products.product_name}
                  </h2>

                  <p className="mt-1 text-xs sm:text-sm text-gray-500">
                    Stok: {item.products.stock}
                  </p>
                </div>

                {/* Price & Quantity */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start w-full sm:w-auto gap-2 sm:gap-3 border-t sm:border-t-0 border-gray-100 pt-2 sm:pt-0">
                  <p className="font-bold text-sm sm:text-base text-gray-900">
                    {item.products.price.toLocaleString("id-ID", {
                      style: "currency",
                      currency: "IDR",
                      minimumFractionDigits: 0,
                    })}
                  </p>

                  <div className="flex items-center gap-2">
                    <button className="h-7 w-7 rounded border text-sm hover:bg-gray-100 cursor-pointer flex items-center justify-center">
                      −
                    </button>

                    <span className="min-w-6 text-center text-sm font-medium">
                      {item.quantity}
                    </span>

                    <button className="h-7 w-7 rounded border text-sm hover:bg-gray-100 cursor-pointer flex items-center justify-center">
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* ringkasan belanja */}
        <div className="w-full lg:w-80 shrink-0 self-start">
          <div className="border p-4 rounded-lg bg-white shadow-xs">
            <h1 className="text-lg font-bold mb-3">Ringkasan Belanja</h1>
            <div className="flex mb-4 justify-between items-center text-sm">
              <p className="text-gray-500">Total</p>
              <p className="font-semibold text-base text-gray-900">
                {total > 0 ? (
                  total.toLocaleString("id-ID", {
                    style: "currency",
                    currency: "IDR",
                    minimumFractionDigits: 0,
                  })
                ) : (
                  <span className="text-gray-500">-</span>
                )}
              </p>
            </div>
            <Button
              onClick={handleCheckout}
              className="w-full bg-green-600 hover:bg-green-500 text-white cursor-pointer font-bold py-2"
            >
              Checkout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartView;
