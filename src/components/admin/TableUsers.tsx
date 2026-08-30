"use client";
import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { useRouter } from "next/navigation";
import { deleteProductById } from "@/app/admin/products/actions";
import toast from "react-hot-toast";
import { Button } from "../ui/button";
import { Eye } from "lucide-react";

type UserProps = {
  id: string;
  fullname: string;
  address: string | null;
  role: string;
  profile_url: string;
  created_at: string;
};

function TableUsers({ users }: { users: UserProps[] }) {
  const router = useRouter();
  return (
    <Table className="table-fixed">
      <TableHeader>
        <TableRow>
          <TableHead className="w-[30%]">Pengguna</TableHead>
          <TableHead className="w-[40%]">Alamat</TableHead>
          <TableHead className="w-[20%]">Role</TableHead>
          <TableHead className="w-[10%]">Aksi</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell>
              <div className="flex items-center gap-3 min-w-0">
                {/* Image */}
                <div className="w-10 h-10 shrink-0 overflow-hidden rounded-sm border">
                  <img
                    src={user.profile_url}
                    alt={user.fullname}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Info */}
                <div className="min-w-0">
                  <p className="font-medium text-sm truncate">
                    {user.fullname}
                  </p>
                </div>
              </div>
            </TableCell>

            <TableCell>{user.address ?? "-"}</TableCell>

            <TableCell className="font-medium">{user.role}</TableCell>
            <TableCell>
              <Button
                size="icon"
                onClick={() => router.push(`/admin/users/detail/${user.id}`)}
                className="bg-green-600 hover:bg-green-500 cursor-pointer"
              >
                <Eye className="w-4 h-4" />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default TableUsers;
