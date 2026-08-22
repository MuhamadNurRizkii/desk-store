import { cn } from "@/lib/utils";
import React from "react";

type SubtitleProps = {
  text: string;
  className?: string;
};

function Subtitle({ text, className }: SubtitleProps) {
  return <h2 className={cn("text-base text-gray-600", className)}>{text}</h2>;
}

export default Subtitle;
