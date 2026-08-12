import React from "react";
import { Toaster } from "react-hot-toast";

function layout({ children }: { children: React.ReactNode }) {
  return (
    <section className="w-full min-h-screen flex items-center justify-center">
      <Toaster />
      {children}
    </section>
  );
}

export default layout;
