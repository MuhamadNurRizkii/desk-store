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
      <main className="w-full min-h-screen flex flex-col overflow-x-hidden">
        <header className="h-14 flex justify-between border-b items-center px-3 sm:px-4 bg-white shrink-0">
          <SidebarTrigger />
          <div className="p-1 sm:p-2 flex gap-2 sm:gap-4 items-center rounded-sm cursor-pointer">
            <p className="hidden sm:block text-sm sm:text-base font-medium truncate max-w-[150px] sm:max-w-xs">
              {profile?.fullname}
            </p>
            <Avatar className={"w-8 h-8 sm:w-9 sm:h-9 shrink-0"}>
              <AvatarImage src={profile?.profile_url} />
              <AvatarFallback>
                {profile?.fullname?.slice(0, 1) || "A"}
              </AvatarFallback>
            </Avatar>
          </div>
        </header>

        <section className="p-3 sm:p-4 md:p-6 flex-1 overflow-x-hidden">
          {children}
        </section>
      </main>
    </SidebarProvider>
  );
}
