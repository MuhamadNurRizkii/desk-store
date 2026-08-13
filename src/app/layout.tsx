import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/pages/Navbar";
import { createClient } from "@/lib/supabase/server";
import { Toaster } from "react-hot-toast";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Desk Store",
  description: "Desk Store | Product Catalog",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`h-full antialiased`}>
      <body className={`min-h-full ${inter.className} flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
