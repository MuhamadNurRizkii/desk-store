import { createClient } from "@/lib/supabase/server";
import UserView from "@/views/user/UserView";
import React from "react";

async function page() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile }: any = await supabase
    .from("users")
    .select("*")
    .eq("id", user?.id);

  const email = user?.email;

  return <UserView user={profile[0]} email={email ?? ""} />;
}

export default page;
