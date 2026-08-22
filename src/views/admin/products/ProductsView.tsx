import { Button } from "@/components/ui/button";
import Subtitle from "@/components/utils/Subtitle";
import Title from "@/components/utils/Title";
import { Plus } from "lucide-react";
import React from "react";

function ProductsView() {
  return (
    <div className="w-full p-2">
      {/* Header */}
      <div>
        <div className="mb-5 flex justify-between ">
          <Title text="Daftar Produk" />
          <Button className={"bg-green-600 hover:bg-green-400 cursor-pointer"}>
            <Plus /> <span>Tambah Produk</span>
          </Button>
        </div>
        <Subtitle text="Kelola Semua Produk DeskStore" className="mb-3" />
        <div className="w-full border-b border-green-600" />
      </div>
      {/* Content */}
      <div></div>
    </div>
  );
}

export default ProductsView;
