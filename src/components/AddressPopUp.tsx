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
      className={`${isActive ? "fixed" : "hidden"} inset-0 z-50 flex items-center justify-center p-4`}
    >
      {/* backdrop overlay */}
      <div
        onClick={() => setIsActive(false)}
        className="absolute inset-0 bg-black/50 transition-opacity"
      />
      <Card className="w-full relative max-w-md p-6 bg-white z-10 shadow-lg border rounded-lg">
        <X
          onClick={() => setIsActive(false)}
          className="absolute w-5 h-5 text-gray-500 hover:text-red-500 hover:cursor-pointer top-4 right-4"
        />
        <form onSubmit={handleAddAddress} className="mt-2">
          <label htmlFor="address" className="mb-3 block font-semibold text-gray-700">
            Masukkan alamat lengkap anda
          </label>
          <Textarea
            id="address"
            name="address"
            placeholder="Masukkan alamat lengkap"
            className="mb-4 min-h-[100px] focus-visible:border-green-600 focus-visible:ring-0"
            required
          />
          <Button
            type="submit"
            disabled={loading}
            className={
              "w-full cursor-pointer border-green-600 text-green-600 hover:text-green-600 hover:bg-green-50 font-bold"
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
