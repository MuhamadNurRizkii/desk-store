import CartView from "@/views/cart/CartView";
import React from "react";
import { findCartItems } from "../product/actions";
import { Toaster } from "react-hot-toast";

async function Cartpage() {
  const cartItems: any = await findCartItems();

  console.log(cartItems);

  console.log(cartItems.data?.cart_items);
  return (
    <>
      <Toaster />
      <CartView cartItems={cartItems.data?.cart_items ?? []} />
    </>
  );
}

export default Cartpage;
