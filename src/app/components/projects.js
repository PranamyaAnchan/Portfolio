"use client";

import SectionHeading from "./sectionheading";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    title: "GrooveX",
    desc: "A Figma-based music recommendation prototype that suggests songs based on mood, genre, and language with an intuitive modern UI.",
    type: "uiux",
    logo: "/projects/groovex.png",
    tech: [{ name: "Figma", icon: "/tech/figma.png" }],
    page: "/project/groovex",
  },
  {
    title: "Namma Kudla",
    desc: "A travel guide prototype for Mangalore that simplifies bus navigation and helps users explore tourist spots and accommodations easily.",
    type: "uiux",
    logo: "/projects/kudla.png",
    tech: [{ name: "Figma", icon: "/tech/figma.png" }],
    page: "/project/kudla",
  },
  {
    title: "Wellness Web",
    desc: "A mental health awareness website with blogs and podcasts designed for simple navigation and better readability.",
    type: "website",
    logo: "/projects/wellnessweb.png",
    tech: [
      { name: "HTML", icon: "/tech/html.png" },
      { name: "CSS", icon: "/tech/css.png" },
      { name: "JavaScript", icon: "/tech/js.png" },
    ],
    page: "/project/wellnessweb",
  },
  {
    title: "Blockchain based Voting System using Facial Recognition",
    desc: "A secure digital voting platform using face recognition with a user-friendly interface for safe and seamless voting.",
    type: "website",
    logo: "/projects/voting.png",
    tech: [
      { name: "React", icon: "/tech/react.png" },
      { name: "SQLite", icon: "/tech/sqlite.png" },
      { name: "Python", icon: "/tech/python.png" },
      { name: "OpenCV", icon: "/tech/opencv.png" },
    ],
    page: "/project/voting",
  },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");

  const filteredProjects =
    filter === "all" ? projects : projects.filter((p) => p.type === filter);

  return (
    <section className="px-4 sm:px-6 md:w-[80%] mx-auto">
      {/* HEADING */}
      <div className="text-center mb-8">
        <h2 className="text-xl md:text-3xl font-semibold text-[#3B2A57]">
          <SectionHeading>Projects</SectionHeading>
        </h2>
      </div>

      {/* FILTER BUTTONS */}
      <div className="flex flex-wrap justify-center gap-3 sm:gap-6 pb-8">
        {["all", "uiux", "website"].map((type) => (
          <span
            key={type}
            onClick={() => setFilter(type)}
            className={`px-3 py-1.5 sm:px-5 sm:py-3 rounded-full text-xs sm:text-sm font-medium cursor-pointer transition
              ${
                filter === type
                  ? "bg-[#CCBBDB] border border-transparent"
                  : "bg-transparent border border-[#B9A7CF]"
              } text-[#2B2236]`}
          >
            {type === "uiux"
              ? "UI/UX"
              : type.charAt(0).toUpperCase() + type.slice(1)}
          </span>
        ))}
      </div>

      {/* PROJECT GRID */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 items-stretch ">
        {filteredProjects.map((p, index) => (
          <div
            key={index}
            className="p-4 md:p-6 mx-2 sm:mx-0 text-center bg-[#E4D9EE]/50 border rounded-xl hover:shadow-lg transition flex flex-col h-full"
          >
            {/* IMAGE */}
            <div className="w-full px-2 sm:px-0">
              <div className="aspect-[16/9] rounded-lg overflow-hidden border border-[#CCBBDB]/30">
                <img
                  src={p.logo}
                  alt="project logo"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* TITLE */}
            <h3 className="mt-2 md:mt-3 text-sm md:text-xl font-semibold text-[#3B2A57]">
              {p.title}
            </h3>

            {/* TECH STACK */}
            {p.tech && (
              <div className="mt-2 md:mt-3 flex justify-center gap-2 flex-wrap">
                {p.tech.map((t, i) => (
                  <div key={i} className="relative group">
                    <img
                      src={t.icon}
                      alt={t.name}
                      className="w-4 h-4 md:w-6 md:h-6 object-contain hover:scale-110 transition"
                    />

                    <div
                      className="absolute left-1/2 -translate-x-1/2 -top-7 
                                    bg-[#3B2A57] text-[#F7F4FA] text-[10px] px-2 py-0.5 rounded 
                                    opacity-0 group-hover:opacity-100 transition whitespace-nowrap"
                    >
                      {t.name}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* DESCRIPTION */}
            <p className="text-xs md:text-sm text-[#7A659F] mt-2 flex-grow leading-snug">
              {p.desc}
            </p>

            <Link href={p.page}>
              <div className="flex justify-center items-center gap-1 text-xs md:text-sm text-[#7A659F] md:text-[#7A659F]/60 md:hover:text-[#3B2A57] transition mt-2 cursor-pointer">
                <span>Read more</span>
                <ArrowUpRight size={16} />
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
