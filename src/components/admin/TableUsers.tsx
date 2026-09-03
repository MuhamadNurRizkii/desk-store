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
  return (
    <Table className="min-w-[600px]">
      <TableHeader>
        <TableRow>
          <TableHead className="w-[35%]">Pengguna</TableHead>
          <TableHead className="w-[45%]">Alamat</TableHead>
          <TableHead className="w-[20%]">Role</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell>
              <div className="flex items-center gap-3 min-w-0">
                {/* Image */}
                <div className="w-10 h-10 shrink-0 overflow-hidden rounded-full border bg-gray-50">
                  <img
                    src={user.profile_url}
                    alt={user.fullname}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-sm truncate" title={user.fullname}>
                    {user.fullname}
                  </p>
                </div>
              </div>
            </TableCell>

            <TableCell className="max-w-[250px] truncate" title={user.address ?? "-"}>
              {user.address ?? "-"}
            </TableCell>

            <TableCell className="font-medium capitalize whitespace-nowrap">
              {user.role}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default TableUsers;
