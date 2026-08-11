import { signUp } from "@/lib/service";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  const { fullname, email, password } = await req.json();
  try {
    const result = await signUp({ fullname, email, password });

    if (!result.success) {
      return NextResponse.json({ result }, { status: 400 });
    }

    return NextResponse.json({ result }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan" },
      { status: 500 },
    );
  }
};
