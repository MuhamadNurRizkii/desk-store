"use client";
import React, { useState } from "react";
import { Button } from "../button";
import { Card, CardContent, CardHeader } from "../card";
import { useRouter } from "next/navigation";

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
    <div className="w-full px-6 py-10">
      {/* category */}
      <div className="rounded-md p-4 border shadow-md mb-8">
        <h1 className="text-2xl font-bold mb-4">Kategori Produk</h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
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
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {filteredProducts.length > 0 ? (
          filteredProducts?.map((product) => (
            <div
              key={product.id}
              className="w-full border hover:border-green-600 hover:cursor-pointer rounded-md overflow-hidden"
              onClick={() => push(`/product/${product.id}`)}
            >
              <div className="w-full aspect-square rounded-sm overflow-hidden">
                <img
                  src={product.product_url}
                  className="w-full h-full object-cover "
                  alt={product.product_name}
                />
              </div>

              <CardContent className="p-2 ">
                <h3 className="truncate">{product.product_name}</h3>
                <p className="font-semibold">
                  {product.price.toLocaleString("id-ID", {
                    style: "currency",
                    currency: "IDR",
                    minimumFractionDigits: 0,
                  })}
                </p>
              </CardContent>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-xl font-bold text-green-600">
            Produk Kosong
          </p>
        )}
      </div>
    </div>
  );
}

export default CatalogProduct;
