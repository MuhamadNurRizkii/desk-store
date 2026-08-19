import React from "react";
import {
  getAddress,
  getPaymentMethod,
  getProduct,
  getSelectedCartItems,
} from "../../product/actions";
import toast, { Toaster } from "react-hot-toast";
import CheckoutView from "@/views/checkout/CheckoutView";

async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{
    mode: string;
    items: string;
    product: string;
    quantity: string;
  }>;
}) {
  const { mode, items, product, quantity } = await searchParams;

  let checkoutData: any = null;

  if (mode === "cart") {
    const selectedProduct = items.split(",").map(Number);
    const result = await getSelectedCartItems(selectedProduct);

    checkoutData = result.data?.map((item: any) => ({
      item_cart_id: item.id,
      product_id: item.products.id,
      product_name: item.products.product_name,
      price: item.products.price,
      quantity: item.quantity,
      product_url: item.products.product_url,
      stock: item.products.stock,
    }));
  }

  console.log(checkoutData);

  if (mode === "buy-now") {
    const productId = Number(product);
    const qty = Number(quantity);

    const result = await getProduct(productId);

    checkoutData = result.data
      ? [
          {
            product_id: result.data.id,
            product_name: result.data.product_name,
            price: result.data.price,
            quantity: qty,
            product_url: result.data.product_url,
            stock: result.data.stock,
          },
        ]
      : [];
  }

  // ambil address user
  const address: any = await getAddress();

  // ambil payment_method
  const payment = await getPaymentMethod();

  // console.log(payment);

  return (
    <>
      <Toaster />
      <CheckoutView
        checkoutData={checkoutData}
        address={address?.data ? address.data : null}
        payments={payment.data ?? []}
      />
    </>
  );
}

export default CheckoutPage;
