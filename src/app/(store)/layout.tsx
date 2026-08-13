import Footer from "@/components/ui/pages/Footer";
import Navbar from "@/components/ui/pages/Navbar";
import { createClient } from "@/lib/supabase/server";
import React from "react";
import { Toaster } from "react-hot-toast";

async function layout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  return (
    <>
      <Navbar fullname={user ? user.user_metadata.fullname : null} />
      <Toaster />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export default layout;
