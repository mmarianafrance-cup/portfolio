"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    {
      name: "Sobre",
      href: "#about",
    },
    {
      name: "Projetos",
      href: "#projects",
    },
    {
      name: "Skills",
      href: "#skills",
    },
    {
      name: "Contacto",
      href: "#contact",
    },
  ];

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-slate-800 bg-slate-950/70 backdrop-blur">

      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">


        {/* Logo */}
        <a
          href="#"
          className="text-xl font-bold text-white"
        >
          Mariana<span className="text-cyan-400">.</span>
        </a>


        {/* Desktop */}
        <div className="hidden gap-8 md:flex">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-slate-300 transition hover:text-cyan-400"
            >
              {link.name}
            </a>
          ))}

        </div>


        {/* Mobile button */}
        <button
          onClick={() => setOpen(!open)}
          className="text-2xl text-white md:hidden"
        >
          ☰
        </button>


      </div>


      {/* Mobile menu */}

      {open && (
        <div className="border-t border-slate-800 px-6 py-6 md:hidden">

          <div className="flex flex-col gap-5">

            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-slate-300 hover:text-cyan-400"
              >
                {link.name}
              </a>
            ))}

          </div>

        </div>
      )}

    </nav>
  );
}