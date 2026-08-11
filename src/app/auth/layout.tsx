import React from "react";

function layout({ children }: { children: React.ReactNode }) {
  return (
    <section className="w-full min-h-screen flex items-center justify-center">
      {children}
    </section>
  );
}

export default layout;
