import Navbar from "@/components/ui/pages/Navbar";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="w-full">
      <Navbar fullname={user ? user.user_metadata.fullname : null} />
    </div>
  );
}
