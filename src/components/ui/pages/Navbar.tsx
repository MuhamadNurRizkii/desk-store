"use client";
import React, { useState } from "react";
import { Input } from "../input";
import Link from "next/link";
import { Search, ShoppingCart } from "lucide-react";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "../avatar";

function Navbar({
  fullname,
  countCart,
  profile,
}: {
  fullname: string | null;
  countCart: any;
  profile: {
    fullname: string;
    profile_url: string;
  } | null;
}) {
  const [search, setSearch] = useState("");

  const router = useRouter();

  const handleSeacrh = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const query = search.trim();

    if (search !== "") {
      router.push(`/seacrh?query=${encodeURIComponent(query)}`);
    } else {
      router.push("/");
    }
  };

  console.log(search);
  return (
    <nav className="fixed top-0 right-0 left-0 z-50 flex bg-white justify-between shadow-sm items-center px-6 py-2">
      <h1 className="font-bold text-xl text-green-600">DeskStore</h1>
      <div className="relative">
        <form onSubmit={handleSeacrh}>
          <Search className="absolute w-5 h-5 top-2 left-1.5 text-gray-4x00" />
          <Input
            onChange={(e) => setSearch(e.target.value)}
            value={search}
            className="w-lg pl-8 focus-visible:border-green-600 focus-visible:ring-0"
            placeholder="Cari produk yang anda butuhkan"
            autoComplete="off"
            name="query"
          />
          <button type="submit" className="hidden"></button>
        </form>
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
            className="p-2 flex gap-2 items-center hover:bg-slate-100 rounded-sm transition-all"
          >
            <Avatar className={"shrink-0"}>
              <AvatarImage src={profile?.profile_url} />
              <AvatarFallback>{profile?.fullname.slice(0, 1)}</AvatarFallback>
            </Avatar>
            <p>{profile?.fullname.slice(0, 6)}...</p>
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
