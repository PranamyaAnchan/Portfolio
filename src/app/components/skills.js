"use client";

import SectionHeading from "./sectionheading";
import { FaDatabase } from "react-icons/fa";

const tech = [
  { name: "HTML", icon: "/tech/html.png" },
  { name: "CSS", icon: "/tech/css.png" },
  { name: "Tailwind CSS", icon: "/tech/tailwind.png" },
  { name: "JavaScript", icon: "/tech/js.png" },
  { name: "React", icon: "/tech/react.png" },
  { name: "Python", icon: "/tech/python.png" },
  { name: "SQLite", icon: "/tech/sqlite.png" },
  { name: "Figma", icon: "/tech/figma.png" },
  { name: "PL/SQL", icon: "react-icon" },
  { name: "Oracle", icon: "react-icon" },
];

export default function Skills() {
  return (
    <section className="text-center px-4">
      <h2 className="text-xl md:text-3xl font-semibold text-[#3B2A57] mb-6">
        <SectionHeading>Skills</SectionHeading>
      </h2>

      {/* MOBILE SCROLL */}
      <div className="overflow-hidden md:hidden">
        <div className="flex gap-3 w-max animate-scroll">
          {[...tech, ...tech].map((item, index) => (
            <span
              key={index}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F0EAF6] text-[#2B2236] rounded-full text-xs font-medium whitespace-nowrap"
            >
              <span className="text-sm">
                {item.icon === "react-icon" ? (
                  <FaDatabase
                    className={
                      item.name === "Oracle" ? "text-red-600" : "text-gray-500"
                    }
                  />
                ) : (
                  <img
                    src={item.icon}
                    alt={item.name}
                    className="w-4 h-4 object-contain"
                  />
                )}
              </span>
              {item.name}
            </span>
          ))}
        </div>
      </div>

      {/* DESKTOP */}
      <div className="hidden md:flex flex-wrap justify-center gap-3">
        {tech.map((item, index) => (
          <span
            key={index}
            className="flex items-center gap-2 px-3 py-1.5 bg-[#F0EAF6] text-[#2B2236] rounded-full text-xs md:text-sm font-medium whitespace-nowrap"
          >
            <span className="text-sm md:text-base">
              {item.icon === "react-icon" ? (
                <FaDatabase
                  className={
                    item.name === "Oracle" ? "text-red-600" : "text-gray-500"
                  }
                />
              ) : (
                <img
                  src={item.icon}
                  alt={item.name}
                  className="w-4 h-4 md:w-5 md:h-5 object-contain"
                />
              )}
            </span>
            {item.name}
          </span>
        ))}
      </div>
    </section>
  );
}
