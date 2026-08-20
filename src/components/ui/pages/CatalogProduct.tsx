"use client";
import React, { useState } from "react";
import { Button } from "../button";
import { Card, CardContent, CardHeader } from "../card";
import { useRouter } from "next/navigation";
import ProductCard from "@/components/ProductCard";

type CategoryType = {
  id: number;
  category_name: string;
}[];

type ProductType = {
  id: number;
  category_id: string;
  product_name: string;
  price: number;
  product_url: string;
}[];

function CatalogProduct({
  category,
  products,
}: {
  category: CategoryType;
  products: ProductType;
}) {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  const filteredProducts =
    selectedCategory === null
      ? products
      : products.filter(
          (product: any) => product.category_id === selectedCategory,
        );

  const { push } = useRouter();
  console.log(products);
  return (
    <div className="w-full px-4 py-6 sm:px-6 sm:py-10">
      {/* category */}
      <div className="rounded-md p-4 border shadow-md mb-8 bg-white">
        <h1 className="text-xl sm:text-2xl font-bold mb-4">Kategori Produk</h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 gap-2">
          <Button
            onClick={() => setSelectedCategory(null)}
            className={
              "text-xs hover:border-green-600 hover:bg-green-100 cursor-pointer"
            }
            variant={"outline"}
          >
            Semua
          </Button>
          {category &&
            category.map((item: any) => (
              <Button
                onClick={() => setSelectedCategory(item.id)}
                key={item.id}
                className={
                  "text-xs hover:border-green-600 hover:bg-green-100 cursor-pointer"
                }
                variant={"outline"}
              >
                {item.category_name}
              </Button>
            ))}
        </div>
      </div>
      {/* catalog product */}
      <ProductCard products={filteredProducts} push={push} />
    </div>
  );
}

export default CatalogProduct;
