import ProductAddView from "@/views/admin/products/ProductAddView";
import React from "react";
import { Toaster } from "react-hot-toast";

function ProductAddPage() {
  return (
    <>
      <Toaster />
      <ProductAddView />
    </>
  );
}

export default ProductAddPage;
