"use server";

import { createClient } from "@/lib/supabase/server";

type productProps = {
  name: string;
  category: number | null;
  description: string;
  productImage: File | any;
  price: number;
  stock: number;
};

export const insertProduct = async (data: productProps) => {
  const supabase = await createClient();

  //   set nama file baru
  const fileExt = data.productImage.name.split(".").pop();
  const filename = `${Date.now()}.${fileExt}`;

  const filePath = `product_image/${filename}`;

  //   upload gambar ke storage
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

  //   ambil public url
  const {
    data: { publicUrl },
  } = supabase.storage.from("toko_online").getPublicUrl(filePath);

  const dataProduct = {
    category_id: data.category,
    product_name: data.name,
    price: data.price,
    stock: data.stock,
    description: data.description,
    product_url: publicUrl,
  };

  //   tambahkan data product ke database
  const { error: productError } = await supabase
    .from("products")
    .insert(dataProduct);

  if (productError) {
    return {
      success: false,
      message: productError.message,
    };
  }

  return {
    success: true,
    message: "Product berhasil ditambahkan!",
  };
};
