import UsersView from "@/views/admin/users/UsersView";
import React from "react";
import { Toaster } from "react-hot-toast";
import { getUsers } from "./actions";

type Props = {
  searchParams: Promise<{
    page?: string;
    role?: string;
    search?: string;
  }>;
};

async function UsersPage({ searchParams }: Props) {
  const { page, role, search } = await searchParams;
  const currentPage = Number(page) || 1;

  const { users, totalPages } = await getUsers(currentPage, role, search);
  return (
    <>
      <Toaster />
      <UsersView users={users ?? []} totalPages={totalPages} />
    </>
  );
}

export default UsersPage;
