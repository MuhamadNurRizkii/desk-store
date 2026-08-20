import { createClient } from "@/lib/supabase/server";
import Image from "next/image";
import React from "react";

function Hero() {
  return (
    <section className="w-full px-4 py-6 sm:px-6 sm:py-10">
      <div className="w-full h-[180px] xs:h-[240px] sm:h-[350px] md:h-[450px] lg:h-[500px] overflow-hidden rounded-xl">
        <img
          src="/banner.webp"
          alt="banner"
          className="w-full h-full object-cover"
          width={1600}
          height={500}
        />
      </div>
    </section>
  );
}

export default Hero;
