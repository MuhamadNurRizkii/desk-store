"use client";
import ProductCard from "@/components/ProductCard";
import { CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

type Product = {
  id: number;
  category_id: number;
  product_name: string;
  price: number;
  product_url: string;
};

type Props = {
  query: string;
};

function SearchView({ query }: Props) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const { push } = useRouter();

  useEffect(() => {
    const searchProducts = async () => {
      if (!query.trim()) {
        setProducts([]);
        return;
      }

      setLoading(true);

      const supabase = createClient();

      const { data, error } = await supabase
        .from("products")
        .select("id, category_id, product_name, price, product_url")
        .ilike("product_name", `%${query}%`);

      if (error) {
        console.log(error.message);
      } else {
        setProducts(data ?? []);
      }

      setLoading(false);
    };

    searchProducts();
  }, [query]);

  console.log(products);

  if (loading) {
    return (
      <div className="w-full px-6 py-10 text-center">
        <div className=" flex items-center gap-2 justify-center text-xl">
          <Spinner className="size-6" />
          <p>Loading...</p>
        </div>
      </div>
    );
  }
  return (
    <div className="w-full px-6 py-10">
      <ProductCard products={products} push={push} />
    </div>
  );
}

export default SearchView;
