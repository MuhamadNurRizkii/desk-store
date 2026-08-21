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
      return;
    }

    // refres
    router.refresh();
  };
  return (
    <div className="w-full px-4 py-6 sm:px-6 sm:py-10 max-w-lg mx-auto">
      <Card className="w-full relative flex flex-col sm:flex-row p-4 sm:p-6 gap-6 bg-white border shadow-sm rounded-lg overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-24 sm:h-auto sm:w-48 sm:bottom-0 bg-green-600 z-0" />
        <div className="p-2 bg-white relative border rounded-md shadow-xs z-10 shrink-0 w-44 mx-auto sm:mx-0 flex flex-col items-center">
          <div className="w-40 h-40 bg-slate-100 overflow-hidden mb-3 rounded-md">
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
            className="w-full cursor-pointer text-xs py-1"
            variant={"outline"}
            onClick={() => fileInputRef?.current?.click()}
          >
            Pilih Foto
          </Button>
        </div>

        <CardContent className="flex-1 relative z-10 p-0 flex flex-col justify-between mt-2 sm:mt-0">
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-gray-800">Biodata Diri</h2>
            <div>
              <p className="text-xs text-muted-foreground">Nama</p>
              <p className="text-sm font-medium text-gray-900">
                {user.fullname}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground">Alamat</p>
              <button className="text-green-600 hover:cursor-pointer text-sm font-medium hover:underline">
                {user.address}
              </button>
            </div>
          </div>
          <div className="flex gap-2 items-end mt-6 w-full">
            <Button className="flex-1 cursor-pointer bg-green-600 hover:bg-green-500 text-white font-bold text-xs sm:text-sm py-2">
              Edit Profil
            </Button>
            <Button
              className="flex-1 cursor-pointer text-xs sm:text-sm py-2"
              variant={"outline"}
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
