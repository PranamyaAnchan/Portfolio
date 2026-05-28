"use client";

import Link from "next/link";

const navLinks = [
  { label: "Home", href: "home" },
  { label: "Skills", href: "skills" },
  { label: "Projects", href: "projects" },
  { label: "Experience", href: "experience" },
  { label: "Contact", href: "contact" },
];


//   { label: "Case Study", href: "case study" },

export default function Footer() {
const scrollTo = (id) => {
    const section = document.getElementById(id);

    if (section) {
      const yOffset = -80;

      const y =
        section.getBoundingClientRect().top +
        window.pageYOffset +
        yOffset;

      window.scrollTo({
        top: y,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="w-full bg-[#F7F4FA] border-t-2 border-dashed border-[#CCBBDB] pt-8 pb-10">
      <div className="w-[90%] md:w-[50%] mx-auto px-4 sm:px-6">

        {/* Top row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">

          {/* Name + tagline */}
          <div>
            <p className="text-[#3B2A57] text-base font-semibold">
              K Pranamya Anchan
            </p>

            <p className="text-[#7A659F] text-xs mt-1">
              UX Designer & Frontend Developer
            </p>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-[#7A659F] text-xs hover:text-[#3B2A57] transition cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>

        </div>
      </div>
    </footer>
  );
}