"use server";

import { signIn, signUp } from "@/lib/service";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const logout = async () => {
  const supabase = await createClient();

  await supabase.auth.signOut();

  redirect("/");
};

export const login = async (formData: FormData) => {
  const data = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const result = await signIn(data);

  return result;
};

export const register = async (formData: FormData) => {
  const data = {
    fullname: formData.get("fullname") as string,
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const result = await signUp(data);

  return result;
};
