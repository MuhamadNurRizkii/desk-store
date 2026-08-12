import Navbar from "@/components/ui/pages/Navbar";
import { createClient } from "@/lib/supabase/server";
import Image from "next/image";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="w-full">
      <Navbar />
    </div>
  );
}
