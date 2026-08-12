import Hero from "@/components/ui/pages/Hero";
import Navbar from "@/components/ui/pages/Navbar";
import { createClient } from "@/lib/supabase/server";
import HomeView from "@/views/homepage/HomeView";

export default function Home() {
  return <HomeView />;
}
