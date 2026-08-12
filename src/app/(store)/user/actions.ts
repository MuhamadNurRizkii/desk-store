"use server";

import { createClient } from "@/lib/supabase/server";
import { use } from "react";

export const uploadFotoProfile = async (formData: FormData) => {
  const supabase = await createClient();

  //   ambil user dari session
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return {
      success: false,
      message: "User tidak terautentikasi",
    };
  }

  //   ambil file dari client
  const file = formData.get("profile") as File;

  if (!file || file.size === 0) {
    return {
      success: false,
      message: "File tidak ditemukan",
    };
  }

  if (!file.type.startsWith("image")) {
    return {
      success: false,
      message: "File harus berupa gambar",
    };
  }

  //   setup nama file baru
  const fileExt = file.name.split(".").pop();
  const fileName = `${user.id}-${Date.now()}.${fileExt}`;

  const filePath = `profile_image/${fileName}`;

  //   upload file ke storage
  const { error: uploadError } = await supabase.storage
    .from("toko_online")
    .upload(filePath, file, {
      contentType: file.type,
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

  //   set public url ke database user
  const { error: updateError } = await supabase
    .from("users")
    .update({
      profile_url: publicUrl,
    })
    .eq("id", user.id);

  if (updateError) {
    return {
      success: false,
      message: updateError.message,
    };
  }

  return {
    success: true,
    message: "Foto profil berhasil diperbarui",
    url: publicUrl,
  };
};
