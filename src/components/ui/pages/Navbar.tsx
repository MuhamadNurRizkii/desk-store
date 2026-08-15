"use client";
import React from "react";
import { Input } from "../input";
import Link from "next/link";
import { Search, ShoppingCart } from "lucide-react";
import { useRouter } from "next/navigation";

function Navbar({
  fullname,
  countCart,
}: {
  fullname: string | null;
  countCart: any;
}) {
  return (
    <nav className="fixed top-0 right-0 left-0 z-50 flex bg-white justify-between shadow-sm items-center px-6 py-2">
      <h1 className="font-bold text-xl text-green-600">DeskStore</h1>
      <div className="relative">
        <Search className="absolute w-5 h-5 top-2 left-1.5 text-gray-4x00" />
        <Input
          className="w-lg pl-8 focus-visible:border-green-600 focus-visible:ring-0"
          placeholder="Cari produk yang anda butuhkan"
        />
      </div>
      <div className="flex justify-between items-center gap-8">
        {/* cart */}
        <Link
          href={"/carts"}
          className="p-2 relative hover:bg-slate-100 rounded-sm transition-all"
        >
          <ShoppingCart />
          {countCart > 0 && (
            <span className="absolute -top-1 w-4 h-4 text-xs text-white flex items-center justify-center text-center bg-red-600 rounded-full -right-1">
              {countCart}
            </span>
          )}
        </Link>
        {/* login / name */}
        {fullname ? (
          <Link
            href={"/user"}
            className="p-2 hover:bg-slate-100 rounded-sm transition-all"
          >
            Halo, {fullname}
          </Link>
        ) : (
          <div className="flex gap-2">
            <Link
              href={"/auth/login"}
              className="px-3 py-2 font-bold text-green-600 border rounded-md border-green-600"
            >
              Masuk
            </Link>
            <Link
              href={"/auth/register"}
              className="px-3 py-2 font-bold text-white  rounded-md bg-green-600"
            >
              Daftar
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
