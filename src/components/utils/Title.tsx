import React from "react";
import { cn } from "@/lib/utils";

type TitleProps = {
  text: string;
  className?: string;
};

function Title({ text, className }: TitleProps) {
  return <h1 className={cn("text-2xl font-bold", className)}>{text}</h1>;
}

export default Title;
