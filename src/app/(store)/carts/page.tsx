import CartView from "@/views/cart/CartView";
import React from "react";
import { findCartItems } from "../product/actions";

async function Cartpage() {
  const cartItems = await findCartItems();

  console.log(cartItems.data?.cart_items);
  return <CartView cartItems={cartItems ?? []} />;
}

export default Cartpage;
