import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import React from "react";

function SuccessView({ order }: any) {
  return (
    <div className="flex min-h-[70vh] w-full items-center justify-center px-6 py-10">
      <div className="w-full max-w-md rounded-lg border p-8">
        <div className="mb-5 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <CheckCircle2 className="h-12 w-12 text-green-600" />
          </div>
        </div>

        <div className="text-center">
          <h1 className="text-2xl font-bold">Pesanan Berhasil!</h1>

          <p className="mt-2 text-sm text-gray-500">
            Terima kasih telah berbelanja di Desk Store.
          </p>
        </div>

        <div className="mt-6 rounded-lg border  bg-gray-50 p-4">
          <div className="flex justify-between border-b pb-3">
            <span className="text-sm text-gray-500">Nomor Pesanan</span>

            <span className="font-semibold">#{order.id}</span>
          </div>

          <div className="flex justify-between border-b py-3">
            <span className="text-sm text-gray-500">Total</span>

            <span className="font-semibold text-green-600">
              {order.final_price.toLocaleString("id-ID", {
                style: "currency",
                currency: "IDR",
                maximumFractionDigits: 0,
              })}
            </span>
          </div>

          <div className="flex justify-between pt-3">
            <span className="text-sm text-gray-500">Metode Pembayaran</span>

            <span className="font-semibold">
              {order.payment_methods?.method}
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4">
          <Link
            href={"/"}
            className="w-full font-semibold py-2 rounded-sm border text-center border-green-600 text-green-600 hover:bg-slate-50"
          >
            Kembali ke halaman
          </Link>
          <Link
            href={"/order"}
            className="w-full font-semibold py-2 rounded-sm border text-center bg-green-600 text-white hover:bg-green-400"
          >
            Lihat Pesanan
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SuccessView;
