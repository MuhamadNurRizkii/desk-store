import CartView from "@/views/cart/CartView";
import React from "react";
import { findCartItems } from "../product/actions";

async function Cartpage() {
  const cartItems: any = await findCartItems();

  console.log(cartItems.data?.cart_items);
  return <CartView cartItems={cartItems.data?.cart_items ?? []} />;
}

export default Cartpage;
