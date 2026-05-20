"use client";

import { Give_You_Glory } from "next/font/google";
import Image from "next/image";

const giveYouGlory = Give_You_Glory({
  subsets: ["latin"],
  weight: "400",
});

export default function About() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="pt-10 mt-5 md:mt-20 flex flex-col justify-center items-center text-center px-6 sm:px-10 md:px-16">
      {/* PROFILE IMAGE */}
      <Image
        src="/profile.png"
        alt="Profile"
        width={400}
        height={400}
        className="object-cover w-50 h-50 sm:w-60 sm:h-65 md:w-72 md:h-72"
      />

      {/* NAME SECTION */}
      <div className="mt-4 text-left md:text-left">
        <h1 className="text-lg sm:text-xl md:text-2xl py-2 text-[#3B2A57]">
          Hey there!!
        </h1>

        <h1 className="text-2xl sm:text-3xl md:text-5xl font-semibold text-[#3B2A57]">
          I am{" "}
          <span className={`${giveYouGlory.className} ml-2 text-[#5A467D]`}>
            K Pranamya Anchan
          </span>
        </h1>
      </div>

      {/* DESCRIPTION */}
      <p className="mt-4 text-sm md:text-lg text-[#7A659F] max-w-xl pt-4">
        Passionate{" "}
        <span className="font-semibold text-[#5A467D]">UI/UX Designer</span> and{" "}
        <span className="font-semibold text-[#5A467D]">Frontend Developer</span>{" "}
        focused on creating clean, minimal and user-friendly digital
        experiences. I see a problem and think, "why not design it my
        way?"—that's where my creativity comes alive.
      </p>

      {/* BUTTONS */}
      <div className="flex gap-3 mt-6">
        <button
          onClick={() => scrollTo("projects")}
          className="px-4 py-2 sm:px-6 sm:py-3 text-sm sm:text-base bg-[#5A467D] border rounded-lg cursor-pointer font-semibold hover:bg-[#3B2A57] transition"
        >
          View projects
        </button>

        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
          <button className="px-4 py-2 sm:px-6 sm:py-3 text-sm sm:text-base text-[#5A467D] border rounded-lg cursor-pointer font-semibold hover:bg-[#F3EFF7] transition">
            Resume
          </button>
        </a>
      </div>
    </section>
  );
}
