import { cookies } from "next/headers";
import { NextRequest } from "next/server";
import { updateSession } from "./lib/supabase/proxy";

export const proxy = async (request: NextRequest) => {
  console.log(request);
  return await updateSession(request);
};

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
