"use client";
import TableUsers from "@/components/admin/TableUsers";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Subtitle from "@/components/utils/Subtitle";
import Title from "@/components/utils/Title";
import { Search } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";

type UserProps = {
  id: string;
  fullname: string;
  address: string | null;
  role: string;
  profile_url: string;
  created_at: string;
};

const ROLE = [
  {
    value: "",
    label: "Semua",
  },
  {
    value: "customer",
    label: "Customer",
  },
  {
    value: "admin",
    label: "Admin",
  },
];

function UsersView({
  users,
  totalPages,
}: {
  users: UserProps[];
  totalPages: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // handle filter product by role
  const handleRoleChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    const role = value;
    if (value.trim() === "") {
      params.delete("role");
    } else {
      params.set("role", role);
      params.delete("search");
    }

    // ketika filter berubah, kembali ke halaman 1
    params.delete("page");

    router.push(`${pathname}?${params.toString()}`);
  };

  // handle search pengguna
  const handleSearchChange = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const params = new URLSearchParams(searchParams.toString());
    const form = e.currentTarget;
    const formData = new FormData(form);

    const search = (formData.get("search") as string).trim();

    if (search.trim() === "") {
      params.delete("search");
    } else {
      params.set("search", search);
      params.delete("role");
    }

    params.delete("page");

    router.push(`${pathname}?${params.toString()}`);
  };
  return (
    <div className="w-full p-2">
      {/* header */}
      <div className="mb-5">
        <Title text="Daftar Pengguna" className="mb-5" />
        <Subtitle text="Kelola Semua Pengguna" className="mb-3" />
        <div className="w-full border-b border-green-600" />
      </div>
      {/* search & filter */}
      <div className="flex max-md:flex-col max-md:gap-2 max-md:border-0 gap-4 border p-2 rounded-sm mb-5">
        <form onSubmit={handleSearchChange} className="relative">
          <Search className="absolute w-6 h-6 left-1 top-1.5 text-gray-300" />
          <Input
            className="border px-8 max-w-md focus-visible:ring-0 focus-visible:border-green-600"
            type="text"
            placeholder="Cari Pengguna"
            name="search"
            autoComplete="off"
          />
          <Button type="submit" className={"hidden"}>
            cari
          </Button>
        </form>
        <div>
          <Select
            items={ROLE}
            onValueChange={(val) => handleRoleChange(String(val))}
          >
            <SelectTrigger className="max-md:w-full w-45">
              <SelectValue placeholder="Role" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {ROLE.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
      {/* content */}
      <div>
        <TableUsers users={users} />
      </div>
    </div>
  );
}

export default UsersView;
