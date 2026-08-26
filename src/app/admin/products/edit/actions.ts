"use server";

import { createClient } from "@/lib/supabase/server";

export type ProductProps = {
  name: string;
  category: number | null;
  description: string;
  price: number;
  stock: number;
  productImage?: File | null;
};

export const updateProductById = async (id: number, data: ProductProps) => {
  const supabase = await createClient();

  let productUrl: string | undefined;

  // Upload gambar baru jika user memilihnya
  if (data.productImage && data.productImage.size > 0) {
    const fileExt = data.productImage.name.split(".").pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const filePath = `product_image/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("toko_online")
      .upload(filePath, data.productImage, {
        contentType: data.productImage.type,
        upsert: true,
      });

    if (uploadError) {
      return {
        success: false,
        message: uploadError.message,
      };
    }

    // Ambil public URL gambar baru
    const {
      data: { publicUrl },
    } = supabase.storage.from("toko_online").getPublicUrl(filePath);

    productUrl = publicUrl;
  }

  // Data yang akan di-update

  const dataProduct = {
    category_id: data.category,
    product_name: data.name,
    price: data.price,
    stock: data.stock,
    description: data.description,

    // Hanya update URL jika ada gambar baru
    ...(productUrl && {
      product_url: productUrl,
    }),
  };

  // Update product berdasarkan ID
  const { error: updateError } = await supabase
    .from("products")
    .update(dataProduct)
    .eq("id", id);

  if (updateError) {
    return {
      success: false,
      message: updateError.message,
    };
  }

  return {
    success: true,
    message: "Product berhasil diupdate!",
  };
};
