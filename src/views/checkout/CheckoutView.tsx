"use client";
import { addAddress, addOrder } from "@/app/(store)/product/actions";
import AddressPopUp from "@/components/AddressPopUp";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, X } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import toast from "react-hot-toast";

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
  const [isActive, setIsActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [paymentMethodId, setPaymentMethodId] = useState<number>(0);

  // total price
  const totalPrice = checkoutData.reduce(
    (total, item) => total + item.quantity * item.price,
    0,
  );

  // pajak
  const ppn = 0.11;

  const tax = Math.round(totalPrice * ppn);

  const finalPrice = totalPrice + tax;

  const router = useRouter();

  // logic tambah alamat

  const handleAddAddress = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    const form = e.currentTarget;

    const formData = new FormData(form);

    const result = await addAddress(formData);
    console.log(result);

    if (result.success) {
      toast.success(result.message, {
        duration: 1000,
      });

      setTimeout(() => {
        form.reset();
        setIsActive(false);
        router.refresh();
      }, 1200);
    } else {
      toast.error(result.message);
    }
    setLoading(false);
  };

  const handleAddOrder = async () => {
    if (!address.address) {
      toast.error("Alamat Wajib diisi!");
      return;
    }

    if (!paymentMethodId || paymentMethodId === 0) {
      toast.error("Pilih metode pembayaran!");
      return;
    }

    const items = checkoutData.map((item) => ({
      product_id: item.product_id,
      quantity: item.quantity,
      subtotal: item.quantity * item.price,
    }));

    const result = await addOrder({
      payment_method_id: paymentMethodId,
      totalPrice,
      tax,
      finalPrice,
      shipping_address: address.address,
      items: items,
    });

    console.log(result);

    if (!result.success) {
      toast.error(result.message);
      return;
    } else {
      toast.success(result.message, {
        duration: 1000,
      });
      setTimeout(() => {
        router.push(`/order/success?orderId=${result.orderId}`);
      }, 1200);
    }
  };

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
                onClick={() => setIsActive(true)}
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
        <div className="flex-1 p-4 border rounded-sm">
          <h2 className="text-lg mb-3  font-bold">Metode Pembayaran</h2>
          <div className="flex flex-col mb-3 gap-2">
            {payments.map((payment) => (
              <div
                key={payment.id}
                onClick={() => setPaymentMethodId(payment.id)}
                className={`
    flex items-center justify-between
    border-b p-3
    cursor-pointer
    transition
    ${
      paymentMethodId === payment.id
        ? "border-green-600 bg-green-50"
        : "hover:border-green-600"
    }
  `}
              >
                <label
                  htmlFor={`payment-${payment.id}`}
                  className="cursor-pointer font-medium"
                >
                  {payment.method}
                </label>

                <input
                  id={`payment-${payment.id}`}
                  name="payment_method"
                  type="radio"
                  value={payment.id}
                  checked={paymentMethodId === payment.id}
                  onChange={() => setPaymentMethodId(payment.id)}
                  className="
        h-5 w-5 cursor-pointer appearance-none rounded-full
        border-2 border-gray-300

        checked:bg-green-600
        checked:ring-4
        checked:ring-green-100
        transition-all
      "
                />
              </div>
            ))}
          </div>
          {/* total harga */}
          <div className="flex justify-between items-center">
            <p className="text-gray-500">Total Harga</p>
            <p className="text-green-600 font-semibold">
              {totalPrice.toLocaleString("id-ID", {
                style: "currency",
                currency: "IDR",
                maximumFractionDigits: 0,
              })}
            </p>
          </div>
          {/* pajak */}
          <div className="flex justify-between items-center">
            <p className="text-gray-500">Pajak (Ppn 11%)</p>
            <p className="text-green-600 font-semibold">
              {tax.toLocaleString("id-ID", {
                style: "currency",
                currency: "IDR",
                minimumFractionDigits: 0,
              })}
            </p>
          </div>
          {/* harga final */}
          <div className="flex mt-5 mb-2 justify-between items-center">
            <p className="text-gray-500">Total Tagihan</p>
            <p className="text-green-600 font-semibold">
              {finalPrice.toLocaleString("id-ID", {
                style: "currency",
                currency: "IDR",
                minimumFractionDigits: 0,
              })}
            </p>
          </div>
          <Button
            onClick={handleAddOrder}
            className={
              "w-full py-5 bg-green-600 hover:bg-green-400 cursor-pointer"
            }
          >
            Beli Sekarang
          </Button>
        </div>
      </div>
      {/* pop up address */}
      <AddressPopUp
        loading={loading}
        isActive={isActive}
        setIsActive={setIsActive}
        handleAddAddress={handleAddAddress}
      />
    </div>
  );
}

export default CheckoutView;
