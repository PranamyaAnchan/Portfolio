"use client";

import { motion } from "framer-motion";

export default function SectionHeading({ children }) {
  return (
    <div className="inline-block">
      {/* Static Heading (NO animation) */}
      <h2 className="font-semibold text-[#3B2A57] mb-2">{children}</h2>

      {/* Animated Underline (center → outward) */}
      <motion.div
        className="h-[3px] bg-[#5A467D] rounded-full origin-center"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: false, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        style={{ transformOrigin: "center" }}
      />
    </div>
  );
}
