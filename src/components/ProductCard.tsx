import React from "react";
import { CardContent } from "./ui/card";
import Link from "next/link";
type Product = {
  id: number;
  category_id: number;
  product_name: string;
  price: number;
  product_url: string;
};

type Props = {
  products: Product[];
  push: () => void;
};

function ProductCard({ products, push }: any) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
      {products.length > 0 ? (
        products?.map((product: any) => (
          <Link
            href={`/product/${product.id}`}
            key={product.id}
            className="w-full border hover:border-green-600 hover:cursor-pointer rounded-md overflow-hidden"
            // onClick={() => push(`/product/${product.id}`)}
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
          </Link>
        ))
      ) : (
        <p className="col-span-full text-center text-xl font-bold text-green-600">
          Produk Kosong
        </p>
      )}
    </div>
  );
}

export default ProductCard;
