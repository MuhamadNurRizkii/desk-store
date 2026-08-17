"use client";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";
import React, { useState } from "react";

type Address = {
  address: string | null;
};

type Payment = {
  id: number;
  method: string;
  created_at: string;
};

type CheckoutItem = {
  product_id: number;
  product_name: string;
  price: number;
  quantity: number;
  product_url: string;
  stock: number;
};

type PropsCheckout = {
  checkoutData: CheckoutItem[];
  address: Address;
  payments: Payment[];
};

function CheckoutView({ checkoutData, address, payments }: PropsCheckout) {
  const [paymentMethodId, setPaymentMethodId] = useState<number | null>(null);
  const totalPrice = checkoutData.reduce(
    (total, item) => total + item.quantity * item.price,
    0,
  );

  return (
    <div className="w-full px-6 py-10">
      <h1 className="text-2xl mb-3 font-bold">Checkout</h1>
      <div className="flex gap-4">
        {/* Checkout */}
        <div className="flex-2 flex flex-col gap-4">
          {/* alamat pengiriman */}
          <div className="w-full rounded-sm border p-4">
            <h2 className="text-lg mb-3 text-gray-600 font-bold">
              ALAMAT PENGIRIMAN
            </h2>
            <p className="mb-3">
              {address.address ? address.address : "Alamat masih kosong"}
            </p>
            {!address.address && (
              <Button
                className={
                  "w-full bg-green-600 hover:bg-green-400 cursor-pointer"
                }
              >
                Tambah Alamat
              </Button>
            )}
          </div>
          {/* detail order */}
          <div className="w-full rounded-sm border p-4">
            {checkoutData.map((data: any) => (
              <div
                key={data.product_id}
                className="p-3 border rounded-sm flex gap-6 mb-3"
              >
                <div className="shrink-0 overflow-hidden rounded-md border">
                  <img
                    src={data.product_url}
                    alt={data.product_name}
                    className="h-20 w-20 object-cover"
                  />
                </div>
                <div className="w-full flex justify-between">
                  <p>{data.product_name}</p>
                  <p className="font-semibold">
                    {data.quantity} x{" "}
                    {data.price.toLocaleString("id-ID", {
                      style: "currency",
                      currency: "IDR",
                      minimumFractionDigits: 0,
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* metode pembayaran */}
        <div className="flex-1 p-4 border">
          <h2 className="text-lg mb-3  font-bold">Metode Pembayaran</h2>
          <div className="flex flex-col gap-2">
            {payments.map((payment) => (
              <div
                key={payment.id}
                className="flex justify-between items-center"
              >
                <label htmlFor={`payment-${payment.id}`}>
                  {payment.method}
                </label>

                <input
                  id={`payment-${payment.id}`}
                  name="payment_method"
                  type="radio"
                  value={payment.id}
                  checked={paymentMethodId === payment.id}
                  onChange={() => setPaymentMethodId(payment.id)}
                />
              </div>
            ))}
            <p>Payment Method ID: {paymentMethodId}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutView;
