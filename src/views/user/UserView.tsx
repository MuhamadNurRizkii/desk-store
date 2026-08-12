"use client";

import { uploadFotoProfile } from "@/app/(store)/user/actions";
import { logout } from "@/app/auth/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import toast from "react-hot-toast";

type UserProfile = {
  id: string;
  fullname: string;
  address: string | null;
  role: string;
  profile_url: string | null;
  created_at: string;
};

function UserView({ user }: { user: UserProfile }) {
  // use ref ke file input
  const fileInputRef = useRef<HTMLInputElement>(null);

  const router = useRouter();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    // ambil file dari input file
    const file = e.target.files?.[0];

    if (!file) return;

    // set file ke form data
    const formData = new FormData();
    formData.append("profile", file);

    // kirim file ke server
    const result = await uploadFotoProfile(formData);

    if (!result.success) {
      toast.error(result.message);
      console.log(result.message);
      return;
    }

    // refres
    router.refresh();
  };
  console.log(user);
  return (
    <div className="w-full px-6 py-10">
      <Card className="max-w-lg relative flex p-4 flex-row">
        <div className="absolute top-0 bottom-0 left-0  w-60 bg-green-600 z-0" />
        <div className="p-2 bg-white relative border rounded-sm">
          <div className="w-48 h-48 bg-slate-100 overflow-hidden mb-4">
            <img
              src={user.profile_url || "/profile.png"}
              className="w-full h-full object-cover"
              alt="Profile"
            />
          </div>
          {/* ganti foto */}
          <input
            ref={fileInputRef}
            className="hidden"
            type="file"
            name="profile"
            id="profile"
            onChange={handleFileChange}
          />
          <Button
            className={"w-full cursor-pointer"}
            variant={"outline"}
            onClick={() => fileInputRef?.current?.click()}
          >
            Pilih Foto
          </Button>
        </div>

        <CardContent className="flex-1">
          <div className="space-y-5">
            <h2 className="text-lg font-bold text-gray-500">Biodata Diri</h2>
            <div>
              <p className="text-sm text-muted-foreground">Nama</p>
              <p>{user.fullname}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Alamat</p>
              <button className="text-green-600 hover:cursor-pointer">
                Tambah Alamat
              </button>
            </div>
          </div>
          <div className="flex gap-2 items-end  h-full">
            <Button
              className={
                "flex-1 cursor-pointer bg-green-600 hover:bg-green-400"
              }
            >
              Edit Profil
            </Button>
            <Button
              className={"flex-1 cursor-pointer"}
              onClick={() => logout()}
            >
              Keluar
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default UserView;
