"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const addToCart = async ({
  product_id,
  qty,
}: {
  product_id: number;
  qty: number;
}) => {
  // set supabase
  const supabase = await createClient();
  // ambil id user
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  const userId = user.id;

  //   cari cart milik user
  const { data: cartUser, error: errorCartUser } = await supabase
    .from("carts")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (errorCartUser) {
    return { success: false, message: errorCartUser.message };
  }

  //   dapatkan cart.id
  let cartId = cartUser?.id;

  if (!cartId) {
    const { data: newCart, error: errorNewCart } = await supabase
      .from("carts")
      .insert({
        user_id: userId,
      })
      .select("id")
      .single();

    if (errorNewCart) {
      return {
        success: false,
        message: errorNewCart.message,
      };
    }

    cartId = newCart?.id;
  }

  //   cari apakah product sudah ada di cart_items
  const { data: cartProduct, error: errorCartProduct } = await supabase
    .from("cart_items")
    .select("id, quantity")
    .eq("product_id", product_id)
    .eq("cart_id", cartId)
    .maybeSingle();

  if (errorCartProduct) {
    return {
      success: false,
      message: errorCartProduct.message,
    };
  }

  //   kalau sudah ada = tambah
  if (cartProduct) {
    const { error } = await supabase
      .from("cart_items")
      .update({
        quantity: cartProduct.quantity + qty,
      })
      .eq("id", cartProduct.id);

    if (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  } else {
    const { error } = await supabase.from("cart_items").insert({
      cart_id: cartId,
      product_id: product_id,
      quantity: qty,
    });

    if (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  }

  return {
    success: true,
    message: "Produk berhasil ditambahkan ke keranjang",
  };
};
