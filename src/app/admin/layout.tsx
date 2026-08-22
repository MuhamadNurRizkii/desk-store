import { AppSidebar } from "@/components/admin/app-sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { createClient } from "@/lib/supabase/server";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("users")
    .select("fullname, profile_url")
    .eq("id", user?.id)
    .single();

  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full">
        <header className="h-14 flex justify-between border-b  items-center px-4">
          <SidebarTrigger />
          <div className="p-1 sm:p-2 flex gap-2 sm:gap-4 items-center  rounded-sm cursor-pointer">
            <p className="hidden sm:block text-lg font-medium">
              {profile?.fullname}
            </p>
            <Avatar className={"w-8 h-8 sm:w-9 sm:h-9 shrink-0"}>
              <AvatarImage src={profile?.profile_url} />
              <AvatarFallback>{profile?.fullname.slice(0, 1)}</AvatarFallback>
            </Avatar>
          </div>
        </header>

        <section className="p-4">{children}</section>
      </main>
    </SidebarProvider>
  );
}
