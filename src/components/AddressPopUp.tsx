import React from "react";
import { Card } from "./ui/card";
import { X } from "lucide-react";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
type AddressProps = {
  loading: boolean;
  isActive: boolean;
  setIsActive: React.Dispatch<React.SetStateAction<boolean>>;
  handleAddAddress: (e: React.FormEvent<HTMLFormElement>) => void;
};
function AddressPopUp({
  loading,
  isActive,
  setIsActive,
  handleAddAddress,
}: AddressProps) {
  return (
    <div
      className={`${isActive ? "fixed" : "hidden"} inset-0 z-50 flex items-center justify-center`}
    >
      <Card className="w-full relative max-w-md p-4">
        <X
          onClick={() => setIsActive(false)}
          className="absolute w-6 h-6 text-red-500 hover:cursor-pointer top-0 right-0"
        />
        <form onSubmit={handleAddAddress}>
          <label htmlFor="address" className="mb-3 block">
            Masukkan alamat lengkap anda
          </label>
          <Textarea
            id="address"
            name="address"
            placeholder="Masukkan alamat lengkap"
            className="mb-3"
          />
          <Button
            type="submit"
            disabled={loading}
            className={
              "w-full cursor-pointer border-green-600 text-green-600 hover:text-green-600 "
            }
            variant={"outline"}
          >
            {loading ? "Loading..." : "Tambah"}
          </Button>
        </form>
      </Card>
    </div>
  );
}

export default AddressPopUp;
