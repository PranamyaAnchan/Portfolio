import { Fragment } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ScreenScroller from "../../components/ScreenScroller";

export const metadata = {
  title: "Namma Kudla — K Pranamya Anchan",
};

const FIGMA =
  "https://www.figma.com/proto/ndOXsD0DgwaGzAKpgVTeX4/Namma-Kudla?node-id=0-1&t=v8y5imqdor3NuSIT-1";

/* ─────────────────────────────────────────────────────────────
   EDIT THESE THREE LISTS
   Screens, colours and fonts for Namma Kudla.
   ───────────────────────────────────────────────────────────── */

// Screens: 10 mobile screens (402 × 875). Save them in /public/projects/kudla/
// as screen-1.png ... screen-10.png, in the order you want them shown.
const screens = Array.from({ length: 10 }, (_, i) => ({
  src: `/projects/kudla/screen-${i + 1}.png`,
  alt: `Namma Kudla app screen ${i + 1}`,
}));

// Colour system.
const palette = [
  { hex: "#1F4D6B" },
  { hex: "#2A6480" },
  { hex: "#33708A" },
  { hex: "#3C7A94" },
  { hex: "#567C8D" },
  { hex: "#0284C7" },
  { hex: "#0F2742" },
  { hex: "#0F766E" },
  { hex: "#23966C" },
  { hex: "#8A38F5" },
  { hex: "#E6EEF4" },
  { hex: "#EBC7A2" },
  // Gradients: add the two colours from Figma, for example:
  // { name: "Linear", gradient: "linear-gradient(135deg, #0284C7, #0F766E)" },
];

// Typography: exact Google Font names. `family` is the fallback.
const typography = [
  { font: "Poppins", family: "sans-serif", weights: "400;500;600", sample: "Which bus goes where?" },
  { font: "Baloo Paaji 2", family: "sans-serif", weights: "400;600", sample: "Namma" },
  { font: "Aclonica", family: "sans-serif", sample: "Kudla" },
];

const fontsUrl = `https://fonts.googleapis.com/css2?${typography
  .map(
    (t) =>
      `family=${t.font.replace(/ /g, "+")}${t.weights ? `:wght@${t.weights}` : ""}`
  )
  .join("&")}&display=swap`;

const flow = ["Search", "View Bus Details", "Explore Nearby", "Plan Travel"];

const designCards = [
  {
    title: "Low-Fidelity First",
    desc: "Wireframes in Figma prioritised layout clarity and navigation logic before any colour or visual polish was introduced.",
  },
  {
    title: "Coastal Colour Palette",
    desc: "Soft blues and muted coastal tones were chosen to reflect Mangalore's identity and create a relaxed, welcoming atmosphere.",
  },
  {
    title: "Minimal, Scannable UI",
    desc: "Clean screens with clear typography ensure users across age groups can navigate without confusion — especially in unfamiliar situations.",
  },
  {
    title: "Accessibility Across Ages",
    desc: "The app was designed to be equally usable for a 60-year-old daily commuter and a 22-year-old tourist — no prior app experience required.",
  },
];

const tools = [
  "Figma",
  "Interactive Prototyping",
  "Wireframing",
  "User Research",
];

const cols = (n) =>
  n === 1 ? "md:grid-cols-1" : n === 2 ? "md:grid-cols-2" : "md:grid-cols-3";

export default function KudlaProject() {
  return (
    <>
      <link rel="stylesheet" href={fontsUrl} />
      <Navbar />

      <main className="min-h-screen">
        {/* Hero */}
        <div className="px-6 md:px-10 pt-20 max-w-7xl mx-auto">
          <div className="relative overflow-hidden bg-[#1a1a2e] rounded-[2rem] px-8 md:px-12 py-10 md:py-14">
            <div
              className="absolute -top-24 -right-20 w-96 h-96 rounded-full opacity-25 pointer-events-none"
              style={{
                background: "radial-gradient(circle, #7c5cfa, transparent)",
              }}
            />

            <div className="relative z-10 grid md:grid-cols-[1.25fr_1fr] gap-10 md:gap-14 items-center">
              <div>
                <span className="inline-block font-body text-xs text-[#b8aaff] bg-white/10 px-3 py-1 rounded-full mb-6">
                  Ongoing · UI/UX
                </span>

                <h1 className="font-display text-6xl md:text-8xl font-light text-white leading-[0.95] mb-6">
                  Namma
                  <br />
                  <span className="text-[#b8aaff]">Kudla</span>
                </h1>
                <p className="font-body text-base text-white/60 max-w-xl leading-relaxed mb-8">
                  A travel-focused UI/UX prototype that brings all essential
                  Mangalore travel information — bus routes, nearby places,
                  accommodation — into one calm, accessible platform.
                </p>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={FIGMA}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-body text-sm px-6 py-3 bg-[#7c5cfa] text-white rounded-full hover:bg-[#6b3ef0] transition-colors"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polygon points="10 8 16 12 10 16 10 8" />
                    </svg>
                    View prototype
                  </a>
                  <Link
                    href="/case_study/kudla"
                    className="inline-flex items-center gap-2 font-body text-sm px-6 py-3 border border-white/25 text-white/85 rounded-full hover:bg-white/10 transition-colors"
                  >
                    Read case study →
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Role", value: "UI/UX Designer" },
                  { label: "Tool", value: "Figma" },
                  { label: "Platform", value: "Mobile App" },
                  { label: "Status", value: "Ongoing" },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="bg-white/5 rounded-2xl p-5 border border-white/10"
                  >
                    <p className="font-body text-xs text-white/45 mb-1">
                      {m.label}
                    </p>
                    <p className="font-body text-sm text-white/85">{m.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 space-y-14">
          {/* Overview */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-5">
              Overview
            </h2>
            <p className="font-body text-base md:text-lg text-[#1a1a2e]/75 leading-relaxed">
              Mangalore is a growing coastal city with increasing tourist
              activity — but exploring it, especially by public bus, is
              unnecessarily confusing. There&apos;s no single platform that
              clearly explains routes, fares, and nearby points of interest.
              Users end up asking locals or switching between multiple apps,
              making the experience inefficient and anxiety-inducing.
            </p>
          </section>

          {/* User flow */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-6">
              Core user flow
            </h2>
            <div className="flex flex-wrap gap-3 items-center">
              {flow.map((step, i) => (
                <Fragment key={step}>
                  <div className="bg-[#f3f0ff] border border-[#cbc1f6] rounded-2xl px-5 py-3 text-center">
                    <p className="font-mono text-xs text-[#6b3ef0] mb-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <p className="font-body text-sm font-medium text-[#1a1a2e]">
                      {step}
                    </p>
                  </div>
                  {i < flow.length - 1 && (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#7c5cfa"
                      strokeWidth="2"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  )}
                </Fragment>
              ))}
            </div>
            <p className="font-body text-sm text-[#1a1a2e]/70 mt-5 leading-relaxed">
              The flow was designed to reduce user effort at every step —
              moving from intent (search) to information (bus details) to
              context (nearby places) to action (plan), without unnecessary
              detours.
            </p>
          </section>

          {/* Screens */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-6">
              App screens
            </h2>
            <ScreenScroller screens={screens} />
          </section>

          {/* Visual design */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-6">
              Visual design
            </h2>
            <div className="bg-[#1a1a2e] text-[#f3f0ff] rounded-3xl px-8 py-8 mb-4">
              <p className="font-body text-sm text-[#b8aaff] mb-3">
                Design inspiration
              </p>
              <p className="font-display text-2xl md:text-3xl font-light leading-snug max-w-2xl">
                Mangalore&apos;s coastal identity — soft blues, calm tones, a
                relaxed and approachable feel.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {designCards.map((d) => (
                <div
                  key={d.title}
                  className="bg-[#f3f0ff] border border-[#cbc1f6] rounded-2xl p-6"
                >
                  <p className="font-body text-sm font-medium text-[#1a1a2e] mb-2">
                    {d.title}
                  </p>
                  <p className="font-body text-sm text-[#1a1a2e]/70 leading-relaxed">
                    {d.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Colour system */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-6">
              Colour system
            </h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
              {palette.map((c) => (
                <div key={c.hex || c.name}>
                  <div
                    className="h-24 md:h-28 rounded-2xl mb-3 border border-[#1a1a2e]/10"
                    style={{ background: c.gradient || c.hex }}
                  />
                  {c.name && (
                    <p className="font-body text-sm text-[#1a1a2e]/85">{c.name}</p>
                  )}
                  {c.hex && (
                    <p className="font-body text-sm text-[#1a1a2e]/70 mt-0.5">
                      {c.hex}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Typography */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-6">
              Typography
            </h2>
            <div className={`grid gap-4 ${cols(typography.length)}`}>
              {typography.map((t, i) => (
                <div
                  key={t.font}
                  className="rounded-3xl bg-[#f3f0ff] border border-[#cbc1f6] p-6 md:p-8"
                >
                  <p className="font-body text-sm text-[#6b3ef0] mb-5">
                    Typeface {String(i + 1).padStart(2, "0")}
                  </p>
                  <p
                    style={{ fontFamily: `"${t.font}", ${t.family}` }}
                    className={`leading-tight break-words text-[#1a1a2e] ${
                      typography.length >= 3
                        ? "text-3xl md:text-2xl lg:text-4xl"
                        : "text-3xl md:text-4xl"
                    }`}
                  >
                    {t.sample}
                  </p>
                  <p
                    style={{ fontFamily: `"${t.font}", ${t.family}` }}
                    className="text-sm text-[#1a1a2e]/60 mt-4 break-words leading-relaxed"
                  >
                    ABCDEFGHIJKLMNOPQRSTUVWXYZ
                    <br />
                    abcdefghijklmnopqrstuvwxyz 0123456789
                  </p>
                  <div className="mt-6 pt-4 border-t border-[#1a1a2e]/10">
                    <p className="text-sm text-[#1a1a2e]/65">{t.font}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Tools */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-6">
              Tools used
            </h2>
            <div className="flex flex-wrap gap-2">
              {tools.map((t) => (
                <span
                  key={t}
                  className="font-body text-sm px-4 py-2 border border-[#1a1a2e]/20 rounded-full text-[#1a1a2e]/80"
                >
                  {t}
                </span>
              ))}
            </div>
          </section>

          {/* CTA */}
          <div className="bg-[#1a1a2e] rounded-3xl p-8 flex flex-wrap gap-4 items-center justify-between">
            <div>
              <p className="font-display text-2xl font-light text-white mb-1">
                Want to go deeper?
              </p>
              <p className="font-body text-sm text-white/50">
                Read the full case study or explore the prototype.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/case_study/kudla"
                className="inline-flex items-center gap-2 font-body text-sm px-6 py-3 bg-[#7c5cfa] text-white rounded-full hover:bg-[#6b3ef0] transition-colors"
              >
                Full case study →
              </Link>
              <a
                href={FIGMA}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-body text-sm px-6 py-3 border border-white/25 text-white/85 rounded-full hover:bg-white/10 transition-colors"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="10 8 16 12 10 16 10 8" />
                </svg>
                Prototype
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}