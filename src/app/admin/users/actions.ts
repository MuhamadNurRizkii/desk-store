"use server";

import { createClient } from "@/lib/supabase/server";

const ITEM_PER_PAGE = 5;

export const getUsers = async (
  page: number = 1,
  role?: string,
  search?: string,
) => {
  const supabase = await createClient();

  //   set from & to
  const froom = (page - 1) * ITEM_PER_PAGE;
  const to = froom + ITEM_PER_PAGE - 1;

  let query = supabase.from("users").select("*", { count: "exact" });

  //   filter users
  if (role?.trim() && role.trim() !== "") {
    query = query.eq("role", role);
  }

  // search users
  if (search && search.trim() !== "") {
    query = query.ilike("fullname", `%${search}%`);
  }
  const { data, error, count } = await query
    .order("id", { ascending: false })
    .range(froom, to);

  if (error) {
    throw new Error(error.message);
  }

  const totalPages = Math.ceil((count ?? 0) / ITEM_PER_PAGE);

  return {
    users: data,
    totalPages,
  };
};
