"use client";
import { usePathname, useSearchParams } from "next/navigation";
import React from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../ui/pagination";
import { url } from "inspector";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
};

function PaginationProduct({ currentPage, totalPages }: PaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createPageURL = (page: number) => {
    const params = new URLSearchParams(searchParams);

    params.set("page", page.toString());

    return `${pathname}?${params.toString()}`;
  };
  return (
    <>
      <Pagination className="mx-auto">
        <PaginationContent>
          {/* previous */}
          <PaginationItem>
            <PaginationPrevious
              href={currentPage > 1 ? createPageURL(currentPage - 1) : "#"}
            />
          </PaginationItem>
          {/* number */}
          {Array.from({ length: totalPages }, (_, index) => {
            const page = index + 1;

            return (
              <PaginationItem key={page}>
                <PaginationLink
                  isActive={page === currentPage}
                  href={createPageURL(page)}
                >
                  {page}
                </PaginationLink>
              </PaginationItem>
            );
          })}
          {/* next */}
          <PaginationItem>
            <PaginationNext
              href={
                currentPage < totalPages ? createPageURL(currentPage + 1) : "#"
              }
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </>
  );
}

export default PaginationProduct;
