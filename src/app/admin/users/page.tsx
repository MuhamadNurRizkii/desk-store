import UsersView from "@/views/admin/users/UsersView";
import React from "react";
import { Toaster } from "react-hot-toast";
import { getUsers } from "./actions";

type Props = {
  searchParams: Promise<{
    page?: string;
  }>;
};

async function UsersPage({ searchParams }: Props) {
  const { page } = await searchParams;
  const currentPage = Number(page) || 1;

  const { users, totalPages } = await getUsers(currentPage);
  return (
    <>
      <Toaster />
      <UsersView users={users ?? []} totalPages={totalPages} />
    </>
  );
}

export default UsersPage;
