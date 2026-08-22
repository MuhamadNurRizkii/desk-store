"use client";

import { addAddress } from "@/app/(store)/product/actions";
import { uploadFotoProfile } from "@/app/(store)/user/actions";
import { logout } from "@/app/auth/actions";
import AddressPopUp from "@/components/AddressPopUp";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { LogOut, Package, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import toast from "react-hot-toast";

type UserProfile = {
  id: string;
  fullname: string;
  address: string | null;
  role: string;
  profile_url: string | null;
  created_at: string;
};

const MENU = [
  {
    icon: <Package className="w-5 h-5" />,
    name: "Pesanan",
    href: "/order",
  },
  {
    icon: <ShoppingCart className="w-5 h-5" />,
    name: "Keranjang",
    href: "/carts",
  },
];

function UserView({ user, email }: { user: UserProfile; email: string }) {
  const [loading, setLoading] = useState(false);
  const [isActive, setIsActive] = useState(false);
  // use ref ke file input
  const fileInputRef = useRef<HTMLInputElement>(null);

  const router = useRouter();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    // ambil file dari input file
    const file = e.target.files?.[0];

    if (!file) return;

    // set file ke form data
    const formData = new FormData();
    formData.append("profile", file);

    // kirim file ke server
    const result = await uploadFotoProfile(formData);

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    // refres
    router.refresh();
  };

  const handleAddAddress = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    const form = e.currentTarget;

    const formData = new FormData(form);

    const result = await addAddress(formData);

    if (result.success) {
      toast.success(result.message, {
        duration: 1000,
      });

      setTimeout(() => {
        form.reset();
        setIsActive(false);
        router.refresh();
      }, 1200);
    } else {
      toast.error(result.message);
    }
    setLoading(false);
  };
  return (
    <div className="w-full flex gap-4 px-4 py-6 sm:px-6 sm:py-10">
      <div className="flex flex-col lg:flex-row gap-5 w-full max-w-6xl mx-auto">
        {/* sidebar */}
        <aside className="w-full lg:w-64 shrink-0">
          <div className="bg-white border rounded-xl shadow-sm overflow-hidden">
            {/* profile */}
            <div className="p-5 border-b">
              <div className="flex items-center gap-3">
                <Avatar className="w-14 h-14 shrink-0">
                  <AvatarImage
                    src={user.profile_url || "/profile.png"}
                    className="object-cover"
                  />
                  <AvatarFallback>{user.fullname.slice(0, 1)}</AvatarFallback>
                </Avatar>

                <div className="min-w-0">
                  <p className="font-semibold text-gray-900 truncate">
                    {user.fullname}
                  </p>

                  <p className="text-xs text-gray-500 mt-1">Member DeskStore</p>
                </div>
              </div>
            </div>

            {/* Menu */}
            <nav className="p-3">
              <div className="space-y-1">
                {MENU.map((menu) => (
                  <Link
                    key={menu.href}
                    href={menu.href}
                    className="flex items-center gap-3 w-full px-3 py-2.5  text-sm font-medium text-gray-600 hover:border-b hover:border-green-600  hover:text-green-600 transition-colors"
                  >
                    <span className="shrink-0">{menu.icon}</span>
                    <span>{menu.name}</span>
                  </Link>
                ))}
              </div>

              {/* Logout */}
              <div className="mt-3 pt-3 border-t">
                <Button
                  onClick={() => logout()}
                  variant="ghost"
                  className="w-full justify-start gap-3 px-3 text-sm  font-medium text-red-500 hover:bg-red-50 hover:text-red-600"
                >
                  <LogOut className="w-5 h-5" />
                  Keluar
                </Button>
              </div>
            </nav>
          </div>
        </aside>

        {/* content */}
        <Card
          className="
      flex-1
      relative
      overflow-hidden
      bg-white
      border
      rounded-xl
      shadow-sm
      p-5
      sm:p-6
    "
        >
          {/* Green Background */}
          <div
            className="
        absolute
        top-0
        left-0
        w-full
        h-24
        bg-green-600
      "
          />

          <div className="relative z-10 flex flex-col sm:flex-row gap-6">
            {/* foto */}
            <div className="w-full sm:w-44 shrink-0">
              <div className="bg-white border rounded-xl shadow-sm p-2">
                {/* Image */}
                <div className="w-full aspect-square rounded-lg overflow-hidden bg-gray-100">
                  <img
                    src={user.profile_url || "/profile.png"}
                    className="w-full h-full object-cover"
                    alt="Profile"
                  />
                </div>

                {/* Input */}
                <input
                  ref={fileInputRef}
                  className="hidden"
                  type="file"
                  name="profile"
                  id="profile"
                  onChange={handleFileChange}
                />

                {/* Button */}
                <Button
                  variant="outline"
                  className="
              w-full
              mt-2
              text-sm
              font-medium
              cursor-pointer
              hover:text-green-600
              hover:border-green-600
            "
                  onClick={() => fileInputRef?.current?.click()}
                >
                  Pilih Foto
                </Button>
              </div>
            </div>

            {/* biodata */}
            <CardContent className="flex-1 p-0">
              <div className="flex flex-col h-full">
                {/* Title */}
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-gray-900">
                    Biodata Diri
                  </h2>

                  <p className="text-sm text-white mt-1">
                    Kelola informasi profil akunmu
                  </p>
                </div>

                {/* Information */}
                <div className="space-y-5 mt-2">
                  {/* Nama */}
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-1">
                      Nama Lengkap
                    </p>

                    <p className="text-sm font-semibold text-gray-900">
                      {user.fullname}
                    </p>
                  </div>

                  {/* Email */}
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-1">
                      Email
                    </p>

                    <p className="text-sm font-semibold text-gray-900">
                      {email}
                    </p>
                  </div>

                  {/* Alamat */}
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-1">
                      Alamat
                    </p>

                    {user.address ? (
                      <p className="text-sm font-semibold text-gray-900">
                        {user.address}
                      </p>
                    ) : (
                      <button
                        onClick={() => setIsActive(true)}
                        className="
                    text-sm
                    font-medium
                    text-green-600
                    hover:text-green-700
                    hover:underline
                    cursor-pointer
                  "
                      >
                        + Tambah alamat
                      </button>
                    )}
                  </div>
                </div>

                {/* Action */}
                <div className="mt-8 pt-5 border-t">
                  <Button
                    className="
                bg-green-600
                hover:bg-green-500
                text-white
                font-semibold
                px-6
              "
                  >
                    Edit Profil
                  </Button>
                </div>
              </div>
            </CardContent>
          </div>
        </Card>
      </div>

      <AddressPopUp
        loading={loading}
        isActive={isActive}
        setIsActive={setIsActive}
        handleAddAddress={handleAddAddress}
      />
    </div>
  );
}

export default UserView;
