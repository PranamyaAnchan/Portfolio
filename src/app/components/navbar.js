"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = ["home", "projects", "experience", "contact"];
  // "case study", 

  // CLOSE MENU ON SCROLL
  useEffect(() => {
    const handleScroll = () => {
      if (open) {
        setOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [open]);

  // LOCK BODY SCROLL WHEN MENU OPEN
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  const scrollTo = (id) => {
    const section = document.getElementById(id);

    if (section) {
      const yOffset = -80;

      const y =
        section.getBoundingClientRect().top + window.pageYOffset + yOffset;

      window.scrollTo({
        top: y,
        behavior: "smooth",
      });
    }

    setOpen(false);
  };

  return (
    <>
      {/* MOBILE MENU BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed top-5 right-5 z-[120] md:hidden p-3 rounded-2xl border border-dashed border-[#3B2A57]/20 bg-[#F0EAF6]/80 backdrop-blur-xl shadow-md text-[#3B2A57] transition-all duration-300 active:scale-90"
        aria-label="Toggle Menu"
      >
        <div className="relative w-6 h-6">
          <Menu
            size={24}
            className={`absolute transition-all duration-300 ${
              open
                ? "rotate-90 scale-0 opacity-0"
                : "rotate-0 scale-100 opacity-100"
            }`}
          />

          <X
            size={24}
            className={`absolute transition-all duration-300 ${
              open
                ? "rotate-0 scale-100 opacity-100"
                : "-rotate-90 scale-0 opacity-0"
            }`}
          />
        </div>
      </button>

      {/* MOBILE MENU OVERLAY */}
      <div
        className={`fixed inset-0 z-[110] md:hidden ${
          open ? "visible" : "invisible"
        }`}
      >
        {/* BACKDROP */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/20 backdrop-blur-xl
  transition-opacity duration-300 ease-out
  ${open ? "opacity-100" : "opacity-0"}`}
        />

        {/* MENU PANEL */}
        <div className="flex items-center justify-center h-full px-6">
          <div
            className={`relative w-full max-w-sm rounded-[32px]
            border border-white/20
            bg-white/10
            backdrop-blur-3xl
            shadow-[0_8px_32px_rgba(31,38,135,0.18)]
            p-10
            transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
            ${
              open
                ? "translate-y-0 scale-100 opacity-100"
                : "translate-y-10 scale-95 opacity-0"
            }`}
          >
            <div className="flex flex-col items-center gap-8">
              {navItems.map((item, index) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item)}
                  className={`text-lg font-semibold tracking-wide text-[#3B2A57]
                  transition-all duration-500 hover:scale-110 active:scale-95
                  ${
                    open
                      ? "translate-y-0 opacity-100"
                      : "translate-y-5 opacity-0"
                  }`}
                  style={{
                    transitionDelay: `${index * 80}ms`,
                  }}
                >
                  {item.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP NAVBAR */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 hidden md:flex items-center justify-center gap-8 px-10 h-14 rounded-2xl border border-dashed border-[#3B2A57]/20 bg-[#F0EAF6]/80 backdrop-blur-md shadow-lg">
        {navItems.map((item) => (
          <button
            key={item}
            onClick={() => scrollTo(item)}
            className="relative text-[#3B2A57] font-medium tracking-wide group cursor-pointer"
          >
            {item.toUpperCase()}

            <span className="absolute left-1/2 -translate-x-1/2 -bottom-1 h-[2px] w-0 bg-[#5A467D] rounded-full transition-all duration-300 group-hover:w-full"></span>
          </button>
        ))}
      </div>
    </>
  );
}
