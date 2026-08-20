import { createClient } from "./supabase/server";

export const signIn = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { success: false, message: error.message };
  }

  return { success: true, message: "Login Berhasil", userId: data.user.id };
};

export const signUp = async ({
  fullname,
  email,
  password,
}: {
  fullname: string;
  email: string;
  password: string;
}) => {
  const supabase = await createClient();

  const { data: registerData, error: errorRegister } =
    await supabase.auth.signUp({
      email: email,
      password: password,
      options: {
        data: {
          fullname,
        },
        emailRedirectTo: "http://localhost:3000/auth/login",
      },
    });

  if (errorRegister) {
    return { success: false, message: errorRegister.message };
  }

  const user: any = registerData.user;

  if (!user) {
    return {
      success: false,
      message: "Registrasi gagal",
    };
  }

  const { error: errorData } = await supabase.from("users").insert({
    id: user.id,
    fullname: fullname,
    role: "customer",
  });

  if (errorData) {
    return { success: false, message: errorData.message };
  }

  return {
    success: true,
    message: "Registrasi Berhasil, cek email untuk verifikasi",
    data: registerData,
  };
};
