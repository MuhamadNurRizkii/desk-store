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
  user,
}: {
  fullname: string | null;
  countCart: any;
  profile: {
    fullname: string;
    profile_url: string;
  } | null;
  user: any;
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
    <nav className="fixed top-0 right-0 left-0 z-50 flex bg-white justify-between shadow-sm items-center px-4 py-2 sm:px-6 sm:py-3 gap-2 sm:gap-4">
      <h1 className="font-bold text-lg sm:text-xl text-green-600 shrink-0">
        <Link href="/">DeskStore</Link>
      </h1>
      <div className="relative flex-1 max-w-[160px] xs:max-w-[240px] sm:max-w-xs md:max-w-md lg:max-w-lg">
        <form onSubmit={handleSeacrh} className="w-full">
          <Search className="absolute w-4 h-4 sm:w-5 sm:h-5 top-2.5 sm:top-2 left-2 text-gray-400" />
          <Input
            onChange={(e) => setSearch(e.target.value)}
            value={search}
            className="w-full pl-7 sm:pl-8 py-1 sm:py-2 text-xs sm:text-sm focus-visible:border-green-600 focus-visible:ring-0"
            placeholder="Cari produk..."
            autoComplete="off"
            name="query"
          />
          <button type="submit" className="hidden"></button>
        </form>
      </div>
      <div className="flex justify-between items-center gap-2 sm:gap-4 md:gap-8 shrink-0">
        {/* cart */}
        <Link
          href={user ? "/carts" : "/auth/login"}
          className="p-1.5 sm:p-2 relative hover:bg-slate-100 rounded-sm transition-all"
        >
          <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" />
          {countCart > 0 && (
            <span className="absolute top-0 sm:-top-1 w-4 h-4 text-[10px] sm:text-xs text-white flex items-center justify-center text-center bg-red-600 rounded-full -right-1">
              {countCart}
            </span>
          )}
        </Link>
        {/* login / name */}
        {fullname ? (
          <Link
            href={"/user"}
            className="p-1 sm:p-2 flex gap-1 sm:gap-2 items-center hover:bg-slate-100 rounded-sm transition-all"
          >
            <Avatar className={"w-8 h-8 sm:w-9 sm:h-9 shrink-0"}>
              <AvatarImage src={profile?.profile_url} />
              <AvatarFallback>{profile?.fullname.slice(0, 1)}</AvatarFallback>
            </Avatar>
            <p className="hidden sm:block text-sm font-medium">
              {profile?.fullname.slice(0, 6)}...
            </p>
          </Link>
        ) : (
          <div className="flex gap-1.5 sm:gap-2">
            <Link
              href={"/auth/login"}
              className="px-2 py-1.5 sm:px-3 sm:py-2 font-bold text-green-600 border rounded-md border-green-600 text-xs sm:text-sm hover:bg-green-50 transition-colors"
            >
              Masuk
            </Link>
            <Link
              href={"/auth/register"}
              className="px-2 py-1.5 sm:px-3 sm:py-2 font-bold text-white rounded-md bg-green-600 text-xs sm:text-sm hover:bg-green-500 transition-colors"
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
