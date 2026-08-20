"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { login } from "@/app/auth/actions";
import { createClient } from "@/lib/supabase/client";

function LoginView() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const { push } = useRouter();
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setLoading(true);

    try {
      const form = event.currentTarget;
      const formData = new FormData(form);

      const { success, message, userId } = await login(formData);

      if (success) {
        toast.success(message, {
          duration: 1000,
        });
        form.reset();

        const supabase = createClient();
        const { data: profile, error: profileError } = await supabase
          .from("users")
          .select("role")
          .eq("id", userId)
          .single();

        if (profileError) {
          toast.error(profileError.message);
        }

        if (profile?.role === "admin") {
          setTimeout(() => {
            push("/admin");
          }, 1500);
        } else {
          setTimeout(() => {
            push("/");
          }, 1500);
        }
      } else {
        toast.error("email atau password salah!");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="w-full flex flex-col items-center justify-center">
      <h1 className="text-2xl font-bold mb-6 text-green-600">Desk Store</h1>
      <Card className="w-full max-w-sm shadow-lg">
        <CardHeader>
          <CardTitle>Masuk ke Desk Store</CardTitle>
          {<p className={`text-green-600`}>{message}</p>}
          <CardAction>
            <Link
              href={"/auth/register"}
              className="font-semibold text-green-600  hover:underline"
            >
              daftar
            </Link>
          </CardAction>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="jhondoe@example.com"
                  name="email"
                  required
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                </div>
                <Input id="password" name="password" type="password" required />
              </div>
            </div>
            <div className="mt-6">
              <Button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-400"
                disabled={loading}
              >
                {loading ? "Loading..." : "Login"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default LoginView;
