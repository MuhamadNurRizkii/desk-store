"use client";

import { logout } from "@/app/auth/actions";
import { createClient } from "@/lib/supabase/server";
import React from "react";

type UserProfile = {
  id: string;
  fullname: string;
  address: string | null;
  role: string;
  profile_url: string | null;
  created_at: string;
};

function UserView({ user }: { user: UserProfile }) {
  console.log(user);
  return (
    <div>
      <h1>Ini Halaman User</h1>
      <button
        onClick={() => logout()}
        className="p-2 hover:bg-gray-200 rounded-md"
      >
        Keluar
      </button>
    </div>
  );
}

export default UserView;
