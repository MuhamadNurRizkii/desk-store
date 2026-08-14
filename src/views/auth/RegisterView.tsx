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

function RegisterView() {
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    try {
      const form = event.currentTarget;
      const formData = new FormData(form);

      const data = {
        fullname: formData.get("fullname") as string,
        email: formData.get("email") as string,
        password: formData.get("password") as string,
      };

      const response = await fetch(
        "https://desk-store.vercel.app/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        },
      );

      const { success, message } = await response.json();

      if (success) {
        toast.success(message, {
          duration: 1500,
        });
        form.reset();
      } else {
        toast.error(message);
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
        <CardHeader className="flex flex-col items-center justify-center">
          <CardTitle>Daftar Sekarang</CardTitle>
          <p>
            Sudah memiliki akun?{" "}
            <Link
              href={"/auth/login"}
              className="font-semibold  text-green-600  hover:underline"
            >
              masuk
            </Link>
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="fullname">Nama Lengkap</Label>
                <Input
                  id="fullname"
                  type="text"
                  placeholder="jhon Doe"
                  name="fullname"
                  required
                />
              </div>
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
                {loading ? "Loading..." : "Daftar"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default RegisterView;
