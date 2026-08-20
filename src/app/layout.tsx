import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

import NextTopLoader from "nextjs-toploader";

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
        <NextTopLoader
          color="#16a34a"
          height={2}
          showSpinner={false}
          crawl={true}
        />
        {children}
      </body>
    </html>
  );
}
