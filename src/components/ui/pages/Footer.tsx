import React from "react";

function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <h2 className="text-xl font-bold text-green-600">DeskStore</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Toko online untuk setup komputer.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Bantuan</h3>

            <div className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
              <a href="#">FAQ</a>
              <a href="#">Hubungi Kami</a>
              <a href="#">Kebijakan Privasi</a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold">Ikuti Kami</h3>

            <div className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
              <a href="#">Instagram</a>
              <a href="#">GitHub</a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          © 2026 DeskStore. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
