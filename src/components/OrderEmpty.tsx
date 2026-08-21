import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import React from "react";

function OrderEmpty() {
  return (
    <div className="w-full min-h-screen flex items-center justify-center px-4">
      <div className="flex flex-col items-center text-center max-w-md">
        {/* Icon */}
        <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-6">
          <ShoppingCart className="w-12 h-12 text-gray-400" strokeWidth={1.5} />
        </div>

        {/* Text */}
        <h2 className="text-xl font-semibold text-gray-900">
          Belum Ada Pesanan
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Kamu belum memiliki riwayat pesanan.
        </p>

        <p className="text-sm text-gray-500">
          Yuk, mulai belanja produk favoritmu!
        </p>

        {/* Button */}
        <Link
          href="/"
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-green-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-green-700 active:scale-95"
        >
          Mulai Belanja
        </Link>
      </div>
    </div>
  );
}

export default OrderEmpty;
