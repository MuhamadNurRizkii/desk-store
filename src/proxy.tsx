import { cookies } from "next/headers";
import { NextRequest } from "next/server";
import { updateSession } from "./lib/supabase/proxy";

export const proxy = async (request: NextRequest) => {
  return await updateSession(request);
};

export const config = {
  matcher: [
    "/products",
    "/user/:path*",
    "/carts",
    "/orders",
    "/dashboard",
    // "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
