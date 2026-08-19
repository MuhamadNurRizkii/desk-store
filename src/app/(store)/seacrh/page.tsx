import SearchView from "@/views/search/SearchView";
import React from "react";

type Props = {
  searchParams: Promise<{
    query?: string;
  }>;
};

async function SearchPage({ searchParams }: Props) {
  const { query } = await searchParams;
  console.log(query);
  return <SearchView query={query ?? ""} />;
}

export default SearchPage;
