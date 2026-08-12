import Image from "next/image";
import React from "react";

function Hero() {
  return (
    <section className="w-full px-6 py-10">
      <div className="w-full h-[500px] overflow-hidden rounded-xl ">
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
