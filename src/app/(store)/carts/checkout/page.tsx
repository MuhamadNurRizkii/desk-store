import React from "react";
import { getProduct, getSelectedCartItems } from "../../product/actions";
import toast, { Toaster } from "react-hot-toast";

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

  if (mode === "cart") {
    const selectedProduct = items.split(",").map(Number);
    const result = await getSelectedCartItems(selectedProduct);
    result.data?.map((product) => console.log(product));
  }

  if (mode === "buy-now") {
    const productId = Number(product);
    const qty = Number(quantity);

    const result = await getProduct(productId);

    console.log("data:", result.data);
    console.log("quantity:", qty);
  }

  return (
    <div className="w-full px-6 py-10">
      <h1>Ini Halaman Checkout</h1>
    </div>
  );
}

export default CheckoutPage;
