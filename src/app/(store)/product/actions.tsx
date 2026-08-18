"use server";

import { createClient } from "@/lib/supabase/server";
import { SupabaseClient } from "@supabase/supabase-js";
import { count } from "console";
import { redirect } from "next/navigation";

type OrderItem = {
  product_id: number;
  quantity: number;
  subtotal: number;
};

type Order = {
  payment_method_id: number;
  totalPrice: number;
  tax: number;
  finalPrice: number;
  shipping_address: string;
  items: OrderItem[];
};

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

export const getCountCart = async () => {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      success: false,
      message: "User tidak ditemukan",
    };
  }

  const userId = user?.id;

  // ambil cart milik user
  const { data: cart } = await supabase
    .from("carts")
    .select("*")
    .eq("user_id", userId)
    .single();

  if (!cart) {
    return {
      success: false,
      count: 0,
    };
  }

  // ambil jumlah cart berdasarkan user
  const { count: countCart, error: errorCountCart } = await supabase
    .from("cart_items")
    .select("*", {
      count: "exact",
      head: true,
    })
    .eq("cart_id", cart.id);

  return {
    success: true,
    count: countCart ?? 0,
  };
};

export const findCartItems = async () => {
  const supabase = await createClient();

  // ambil user
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // user id
  const userId = user?.id;

  const { data: cartItems, error: errorCartItems } = await supabase
    .from("carts")
    .select(
      `
    id,
    cart_items (
      id,
      product_id,
      quantity,
      products (
        id,
        product_name,
        price,
        stock,
        description,
        product_url
      )
    )
  `,
    )
    .eq("user_id", userId)
    .single();

  if (errorCartItems) {
    return {
      success: false,
      message: errorCartItems.message,
    };
  }

  console.log(cartItems.cart_items);

  return {
    success: true,
    message: "product cart berhasil diambil",
    data: cartItems,
  };
};

export const getSelectedCartItems = async (selectedItems: number[]) => {
  const supabase = await createClient();
  const { data: products, error: errorProducts } = await supabase
    .from("cart_items")
    .select(
      "id, quantity, products(id, product_name, price, stock, product_url)",
    )
    .in("id", selectedItems);

  if (errorProducts) {
    return {
      success: false,
      message: errorProducts.message,
    };
  }

  return {
    success: true,
    data: products,
  };
};

export const getProduct = async (productId: number) => {
  const supabase = await createClient();

  const { data: product, error: errorProduct } = await supabase
    .from("products")
    .select("id, product_name, price, stock, product_url")
    .eq("id", productId)
    .single();

  if (errorProduct) {
    return {
      success: false,
      message: errorProduct.message,
    };
  }

  return {
    success: true,
    data: product,
  };
};

export const getAddress = async () => {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      success: false,
      message: "User belum login",
    };
  }

  // ambil user berdasarkan user saat ini
  const { data: userAddress, error: errorUserAddress } = await supabase
    .from("users")
    .select("address")
    .eq("id", user?.id)
    .single();

  if (errorUserAddress) {
    return {
      success: false,
      message: errorUserAddress.message,
    };
  }

  return {
    success: true,
    data: userAddress,
  };
};

export const getPaymentMethod = async () => {
  const supabase = await createClient();

  const { data: payment, error } = await supabase
    .from("payment_methods")
    .select("*");

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  return {
    success: true,
    data: payment,
  };
};

export const addAddress = async (formData: FormData) => {
  console.log(formData);
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const userId = user?.id;

  // tambah alamat berdasarkan user id
  const { error } = await supabase
    .from("users")
    .update({
      address: formData.get("address") as string,
    })
    .eq("id", userId);

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  return {
    success: true,
    message: "Alamat berhasil ditambahkan",
  };
};

export const addOrder = async ({
  payment_method_id,
  totalPrice,
  tax,
  finalPrice,
  shipping_address,
  items,
}: Order) => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  // ambil userId
  const userId = user?.id;

  const status = payment_method_id !== 4 ? "paid" : "pending";

  // menambahkan data order
  const { data: order, error: errorOrder } = await supabase
    .from("orders")
    .insert({
      user_id: userId,
      payment_method_id,
      total_price: totalPrice,
      tax: tax,
      final_price: finalPrice,
      status: status,
      shipping_address: shipping_address,
    })
    .select("*")
    .single();

  if (errorOrder) {
    return {
      success: false,
      message: errorOrder.message,
    };
  }

  // insert order items
  const orderItems = items.map((item) => ({
    order_id: order.id,
    product_id: item.product_id,
    quantity: item.quantity,
    subtotal: item.subtotal,
  }));

  const { error: itemError } = await supabase
    .from("order_items")
    .insert(orderItems);

  if (itemError) {
    return {
      success: false,
      message: itemError.message,
    };
  }

  return {
    success: true,
    message: "Order berhasil dibuat",
    orderId: order.id,
  };
};
