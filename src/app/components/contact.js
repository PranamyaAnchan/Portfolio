"use client";
import { FaLinkedin, FaEnvelope } from "react-icons/fa";
import SectionHeading from "./sectionheading";

export default function Contact() {
  return (
    <section className="w-full flex justify-center items-center pb-20 px-4 md:px-8">
      {/* Glass Container */}
      <div className="w-[92%] max-w-xl backdrop-blur-lg bg-[#E4D9EE]/50 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.2)] p-5 sm:p-8">
        <h2 className="text-xl font-semibold text-[#3B2A57] mb-3 md:mb-5 text-center">
          <SectionHeading>Contact Me</SectionHeading>
        </h2>

        {/* Icons */}
        <div className="flex flex-col items-center mt-3 md:mt-5 text-[#5A467D] text-lg">
          <a
            href="https://www.linkedin.com/in/k-pranamya-anchan-9340a6356"
            target="_blank"
            rel="noopener noreferrer"
            className="flex hover:scale-110 transition md:gap-4 gap-3 my-3"
          >
            <FaLinkedin />
            <p className="text-xs md:text-sm">k-pranamya-anchan-9340a6356</p>
          </a>

          <a
            href="mailto:kpranamyaanchan@gmail.com"
            className="flex hover:scale-110 transition md:gap-4 gap-3"
          >
            <FaEnvelope />
            <p className="text-xs md:text-sm">kpranamyaanchan@gmail.com</p>
          </a>
        </div>
      </div>
    </section>
  );
}
