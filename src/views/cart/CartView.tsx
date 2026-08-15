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
    <div className="px-6 py-10">
      <h1 className="text-2xl font-bold mb-3">Keranjang</h1>
      {/* detail cart */}
      <div className="flex gap-2 rounded-sm">
        {/* cart item */}
        <div className="flex-2 p-4 ">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 rounded-lg border bg-white p-4 mb-3"
            >
              {/* Checkbox */}
              <input
                type="checkbox"
                className="h-5 w-5 cursor-pointer accent-black"
                checked={selectedItems.includes(item.id)}
                onChange={(e) => handleCheckbox(e, item.id)}
              />

              {/* Product Image */}
              <div className="shrink-0 overflow-hidden rounded-md border">
                <img
                  src={item.products.product_url}
                  alt={item.products.product_name}
                  className="h-24 w-24 object-cover"
                />
              </div>

              {/* Product Info */}
              <div className="flex min-w-0 flex-1 items-center justify-between gap-6">
                <div className="min-w-0">
                  <h2 className="truncate text-base font-semibold">
                    {item.products.product_name}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Stok: {item.products.stock}
                  </p>
                </div>

                {/* Price & Quantity */}
                <div className="flex shrink-0 flex-col items-end gap-3">
                  <p className="font-bold">
                    {item.products.price.toLocaleString("id-ID", {
                      style: "currency",
                      currency: "IDR",
                      minimumFractionDigits: 0,
                    })}
                  </p>

                  <div className="flex items-center gap-2">
                    <button className="h-7 w-7 rounded border text-sm hover:bg-gray-100">
                      −
                    </button>

                    <span className="min-w-6 text-center text-sm">
                      {item.quantity}
                    </span>

                    <button className="h-7 w-7 rounded border text-sm hover:bg-gray-100">
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* ringkasan belanja */}
        <div className="flex-1  self-start p-4 ">
          <div className="border p-4 rounded-lg">
            <h1 className="text-lg font-bold mb-3">Ringkasan Belanja</h1>
            <div className="flex mb-3 justify-between items-center">
              <p className="text-gray-500">Total</p>
              <p className="font-semibold ">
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
              className={"w-full bg-green-600 hover:bg-green-400"}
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
