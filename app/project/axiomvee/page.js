import { Fragment } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export const metadata = {
  title: "Axiomvee — K Pranamya Anchan",
  description:
    "Designed, developed and launched the Axiomvee website end to end at Brandquake — a US IT staffing and hiring-verification company.",
};

const LIVE_URL = "https://axiomvee.com/";

/* ─────────────────────────────────────────────────────────────
   EDIT THESE LISTS
   Images, colours, typography and copy for Axiomvee.
   ───────────────────────────────────────────────────────────── */

// Device screens. Save them in /public/projects/axiomvee/
const devices = [
  {
    label: "Desktop",
    src: "/projects/axiomvee/home-web.png",
    alt: "Axiomvee homepage on desktop",
  },
  {
    label: "Tablet",
    src: "/projects/axiomvee/home-tab.png",
    alt: "Axiomvee homepage on tablet",
  },
  {
    label: "Mobile",
    src: "/projects/axiomvee/home-mobile.png",
    alt: "Axiomvee homepage on mobile",
  },
];

// Colour system. Names and roles are suggestions: rename freely.
const palette = [
  { name: "Abyss", hex: "#060F27", role: "Deepest background" },
  { name: "Midnight", hex: "#0A1838", role: "Primary dark" },
  { name: "Ink Blue", hex: "#122350", role: "Surfaces" },
  { name: "Navy", hex: "#16285C", role: "Cards & sections" },
  { name: "Deep Blue", hex: "#213366", role: "Borders & depth" },
  { name: "Electric Blue", hex: "#2F6BFF", role: "Primary action" },
  { name: "Sky", hex: "#6E9BFF", role: "Highlights" },
  { name: "Mist", hex: "#A2AED0", role: "Secondary text" },
  { name: "Frost", hex: "#EEF2FF", role: "Light surfaces" },
  { name: "Gold", hex: "#B08D3C", role: "Accent & trust" },
  { name: "White", hex: "#FFFFFF", role: "Text on dark" },
];

/* TYPOGRAPHY — waiting for fonts. Uncomment this block, the <link> in the
   return, and the Typography <section> below once the fonts are final.

const typography = [
  { font: "FONT NAME", family: "sans-serif", weights: "400;500;600", sample: "Verified talent, faster." },
  { font: "FONT NAME", family: "sans-serif", weights: "400;600", sample: "Axiomvee" },
];

const fontsUrl = `https://fonts.googleapis.com/css2?${typography
  .map(
    (t) =>
      `family=${t.font.replace(/ /g, "+")}${t.weights ? `:wght@${t.weights}` : ""}`
  )
  .join("&")}&display=swap`;

const cols = (n) =>
  n === 1 ? "md:grid-cols-1" : n === 2 ? "md:grid-cols-2" : "md:grid-cols-3";
*/

const problems = [
  {
    icon: "🧩",
    title: "Messy layout",
    desc: "Sections had no clear structure, so visitors couldn't tell where to look or what to do next.",
  },
  {
    icon: "📝",
    title: "Scattered content",
    desc: "Information about services and verification was spread unevenly, with no logical hierarchy.",
  },
  {
    icon: "🤖",
    title: "Generic, AI-made feel",
    desc: "The site looked auto-generated, which undermines trust for a company whose business is verification.",
  },
  {
    icon: "🎨",
    title: "Weak colour & type",
    desc: "The colour system and fonts lacked consistency and didn't communicate a professional staffing brand.",
  },
  {
    icon: "🖼️",
    title: "No visuals",
    desc: "No imagery or visual support, leaving pages flat, text-heavy and forgettable.",
  },
];

const ownership = ["Research & Direction", "UI Design in Figma", "Development in Next.js", "Launch"];

const designCards = [
  {
    title: "Trust-First Visual Language",
    desc: "Deep navy surfaces with a restrained gold accent signal credibility and authority, the right tone for a company that verifies candidates and hires.",
  },
  {
    title: "Structured Content Hierarchy",
    desc: "Content was reorganised into clear, scannable sections so services, the verification process and calls to action each have a defined place.",
  },
  {
    title: "Purposeful Visuals",
    desc: "Imagery and graphic elements were introduced to replace the text-only pages and give the brand a more human, professional presence.",
  },
  {
    title: "Responsive Across Devices",
    desc: "Layouts were designed and built for desktop, tablet and mobile so employers and candidates get a consistent experience everywhere.",
  },
];

const buildNotes = [
  {
    index: "01",
    title: "Redefining the foundation",
    desc: "Started by replacing the colour system and typography, since the old site's inconsistency was a root cause of its unprofessional look. A defined palette became the base for every component.",
  },
  {
    index: "02",
    title: "Designing in Figma",
    desc: "Layouts for the homepage and key pages were designed in Figma first, with desktop, tablet and mobile versions so spacing, hierarchy and content flow were settled before any code.",
  },
  {
    index: "03",
    title: "Developing in Next.js",
    desc: "The approved designs were built as a React/Next.js website, with reusable components and responsive breakpoints to keep the build consistent and maintainable.",
  },
  {
    index: "04",
    title: "Launch",
    desc: "Tested across screen sizes and launched live at axiomvee.com, handling the entire process from first sketch to deployment on my own.",
  },
];

const learnings = [
  {
    title: "A design system is the fastest path to trust",
    body: "Fixing colour and type first made every later decision easier and instantly moved the site away from the generic, auto-generated look.",
  },
  {
    title: "Owning design and development removes friction",
    body: "Designing and building the same site meant no hand-off gaps. I could adjust a layout in code the moment it didn't feel right.",
  },
  {
    title: "Industry context shapes visual tone",
    body: "A verification-focused staffing company needs to feel dependable. Every choice, from the palette to the spacing, was made with that credibility in mind.",
  },
];

const tools = ["Figma", "Next.js", "React", "Responsive Design", "UI/UX Design", "Web Development"];

// Device frames: the screenshot sits inside a CSS-drawn browser, tablet or
// phone, so any image fits the screen area edge to edge.
function DeviceFrame({ type, src, alt }) {
  // eslint-disable-next-line @next/next/no-img-element
  const img = <img src={src} alt={alt} className="block w-full h-auto" loading="lazy" />;

  if (type === "desktop") {
    return (
      <div>
        <div className="rounded-xl bg-[#16285C] border border-white/15 shadow-[0_30px_70px_rgba(10,24,56,0.28)] overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-[#122350] border-b border-white/10">
            <span className="w-2.5 h-2.5 rounded-full bg-[#A2AED0]/40" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#A2AED0]/40" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#A2AED0]/40" />
            <span className="flex-1 mx-3 rounded-md bg-[#0A1838] px-3 py-1 text-center font-body text-[10px] text-[#A2AED0]">
              axiomvee.com
            </span>
          </div>
          <div className="bg-[#EEF2FF]">{img}</div>
        </div>
        {/* monitor stand */}
        <div className="mx-auto h-3 w-[16%] bg-gradient-to-b from-[#213366] to-[#16285C]" />
        <div className="mx-auto h-1.5 w-[34%] rounded-b-xl bg-[#213366]" />
      </div>
    );
  }

  if (type === "tablet") {
    return (
      <div className="relative rounded-[1.6rem] bg-[#0A1838] p-2.5 border border-[#2F6BFF]/30 shadow-[0_24px_50px_rgba(10,24,56,0.28)]">
        <span className="absolute top-1/2 left-[5px] -translate-y-1/2 w-1 h-1 rounded-full bg-[#A2AED0]/50" />
        <div className="rounded-[1.1rem] overflow-hidden bg-[#EEF2FF]">{img}</div>
      </div>
    );
  }

  return (
    <div className="relative rounded-[2rem] bg-[#0A1838] p-2 border border-[#2F6BFF]/30 shadow-[0_24px_50px_rgba(10,24,56,0.28)]">
      <span className="absolute top-3.5 left-1/2 -translate-x-1/2 h-4 w-14 rounded-full bg-[#060F27] z-10" />
      <div className="rounded-[1.5rem] overflow-hidden bg-[#EEF2FF]">{img}</div>
    </div>
  );
}

export default function AxiomveeProject() {
  return (
    <>
      {/* <link rel="stylesheet" href={fontsUrl} /> */}
      <Navbar />

      <main className="min-h-screen">
        {/* Hero */}
        <div className="px-6 md:px-10 pt-20 max-w-7xl mx-auto">
          <div className="relative overflow-hidden bg-[#060F27] rounded-[2rem] px-8 md:px-12 py-10 md:py-14">
            <div
              className="absolute -top-24 -right-20 w-96 h-96 rounded-full opacity-30 pointer-events-none"
              style={{
                background: "radial-gradient(circle, #2F6BFF, transparent)",
              }}
            />

            <div className="relative z-10 grid md:grid-cols-[1.25fr_1fr] gap-10 md:gap-14 items-center">
              <div>
                <span className="inline-block font-body text-xs text-[#6E9BFF] bg-white/10 px-3 py-1 rounded-full mb-6">
                  Live · Web Design &amp; Development
                </span>

                <h1 className="font-display text-6xl md:text-8xl font-light text-white leading-[0.95] mb-6">
                  Axiom
                  <span className="text-[#6E9BFF]">vee</span>
                </h1>
                <p className="font-body text-base text-white/60 max-w-xl leading-relaxed mb-8">
                  A complete redesign and build of the website for a US-based IT
                  staffing company that verifies hiring and the candidates who
                  apply, turning a cluttered, generic site into a clear,
                  credible and responsive experience.
                </p>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={LIVE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-body text-sm px-6 py-3 bg-[#2F6BFF] text-white rounded-full hover:bg-[#1f55dd] transition-colors"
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
                    Visit live site
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Role", value: "Designer & Developer" },
                  { label: "Company", value: "Brandquake" },
                  { label: "Tools", value: "Figma · Next.js" },
                  { label: "Timeline", value: "2 months" },
                  { label: "Platform", value: "Web · Tablet · Mobile" },
                  { label: "Client", value: "US IT Staffing" },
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
                <a
                  href={LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="col-span-2 bg-[#2F6BFF]/15 rounded-2xl p-5 border border-[#6E9BFF]/30 hover:bg-[#2F6BFF]/25 transition-colors"
                >
                  <p className="font-body text-xs text-white/45 mb-1">Website</p>
                  <p className="font-body text-sm text-[#6E9BFF]">
                    axiomvee.com ↗
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 space-y-14">
          {/* Brandquake note */}
          <section className="bg-[#EEF2FF] border border-[#A2AED0]/50 rounded-3xl px-7 py-6 flex gap-5 items-start">
            <div className="w-1 self-stretch rounded-full bg-gradient-to-b from-[#B08D3C] to-[#2F6BFF] shrink-0" />
            <div>
              <p className="font-body text-sm font-medium text-[#0A1838] mb-1.5">
                Created at Brandquake
              </p>
              <p className="font-body text-sm text-[#0A1838]/70 leading-relaxed">
                This project was delivered while I was working at Brandquake.
              </p>
            </div>
          </section>

          {/* Overview */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#0A1838] mb-5">
              Overview
            </h2>
            <p className="font-body text-base md:text-lg text-[#0A1838]/75 leading-relaxed mb-4">
              Axiomvee is an IT staffing company based in the United States. It
              verifies both the hiring process and the people who apply, which
              means trust is the whole product. Its website needed to look as
              reliable as the service it offers.
            </p>
            <p className="font-body text-base md:text-lg text-[#0A1838]/75 leading-relaxed">
              The existing site worked against that goal. I took on the full
              project: defining the visual direction, designing the interface in
              Figma, building it in Next.js and launching it live.
            </p>
          </section>

          {/* Problem */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#0A1838] mb-6">
              The problem
            </h2>
            <p className="font-body text-sm md:text-base text-[#0A1838]/70 leading-relaxed mb-6 max-w-3xl">
              The previous website had no real structure and read as if it had
              been generated automatically. For a company built on credibility,
              that first impression was costing trust.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {problems.map((p) => (
                <div
                  key={p.title}
                  className="bg-[#EEF2FF] border border-[#A2AED0]/50 rounded-2xl p-6"
                >
                  <span className="text-2xl mb-3 block">{p.icon}</span>
                  <p className="font-body text-sm font-medium text-[#0A1838] mb-2">
                    {p.title}
                  </p>
                  <p className="font-body text-sm text-[#0A1838]/70 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Ownership flow */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#0A1838] mb-6">
              My role, end to end
            </h2>
            <div className="flex flex-wrap gap-3 items-center">
              {ownership.map((step, i) => (
                <Fragment key={step}>
                  <div className="bg-[#EEF2FF] border border-[#A2AED0]/50 rounded-2xl px-5 py-3 text-center">
                    <p className="font-mono text-xs text-[#2F6BFF] mb-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <p className="font-body text-sm font-medium text-[#0A1838]">
                      {step}
                    </p>
                  </div>
                  {i < ownership.length - 1 && (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#2F6BFF"
                      strokeWidth="2"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  )}
                </Fragment>
              ))}
            </div>
            <p className="font-body text-sm text-[#0A1838]/70 mt-5 leading-relaxed max-w-3xl">
              No hand-offs between designer and developer: every design decision
              was made with the build in mind, and every build decision was
              checked against the design.
            </p>
          </section>

          {/* Responsive screens */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#0A1838] mb-6">
              Designed to fit every screen
            </h2>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#EEF2FF] via-[#E1E8FF] to-[#C9D5F5] border border-[#A2AED0]/50 px-5 md:px-10 pt-10 md:pt-14 pb-8 md:pb-10">
              <div
                className="absolute -top-32 left-1/4 w-[34rem] h-[34rem] rounded-full opacity-25 pointer-events-none"
                style={{ background: "radial-gradient(circle, #6E9BFF, transparent 65%)" }}
              />
              <div
                className="absolute -bottom-40 -right-24 w-96 h-96 rounded-full opacity-20 pointer-events-none"
                style={{ background: "radial-gradient(circle, #B08D3C, transparent 65%)" }}
              />
              <div className="relative z-10 grid md:grid-cols-[2.2fr_1.1fr_0.7fr] gap-10 md:gap-8 items-end">
                {devices.map((d) => {
                  const type = d.label.toLowerCase() === "desktop" ? "desktop" : d.label.toLowerCase() === "tablet" ? "tablet" : "mobile";
                  const width = type === "tablet" ? "max-w-sm" : type === "mobile" ? "max-w-[220px]" : "";
                  return (
                    <figure key={d.label} className={`m-0 w-full mx-auto ${width}`}>
                      <DeviceFrame type={type} src={d.src} alt={d.alt} />
                      <figcaption className="font-body text-xs text-[#0A1838]/60 mt-4 text-center">
                        {d.label}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Process */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#0A1838] mb-6">
              How it came together
            </h2>
            <div className="space-y-0 divide-y divide-[#A2AED0]/50 border border-[#A2AED0]/50 rounded-2xl overflow-hidden">
              {buildNotes.map((s) => (
                <div key={s.index} className="flex gap-5 px-6 py-5 bg-[#EEF2FF]">
                  <span className="font-mono text-[#2F6BFF] text-xs shrink-0 pt-0.5">
                    {s.index}
                  </span>
                  <div>
                    <p className="font-body text-sm font-medium text-[#0A1838] mb-1.5">
                      {s.title}
                    </p>
                    <p className="font-body text-sm text-[#0A1838]/70 leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Visual design */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#0A1838] mb-6">
              Visual design
            </h2>
            <div className="bg-[#060F27] text-white rounded-3xl px-8 py-8 mb-4">
              <p className="font-body text-sm text-[#6E9BFF] mb-3">
                Design direction
              </p>
              <p className="font-display text-2xl md:text-3xl font-light leading-snug max-w-2xl">
                Deep navy, a confident blue and a touch of gold: a look that
                says dependable, professional and verified.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {designCards.map((d) => (
                <div
                  key={d.title}
                  className="bg-[#EEF2FF] border border-[#A2AED0]/50 rounded-2xl p-6"
                >
                  <p className="font-body text-sm font-medium text-[#0A1838] mb-2">
                    {d.title}
                  </p>
                  <p className="font-body text-sm text-[#0A1838]/70 leading-relaxed">
                    {d.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Colour system */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#0A1838] mb-6">
              Colour system
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {palette.map((c) => (
                <div key={c.hex}>
                  <div
                    className="h-24 md:h-28 rounded-2xl mb-3 border border-[#0A1838]/10"
                    style={{ background: c.hex }}
                  />
                  <p className="font-body text-sm text-[#0A1838]/85">{c.name}</p>
                  <p className="font-body text-sm text-[#0A1838]/70 mt-0.5">
                    {c.hex}
                  </p>
                  <p className="font-body text-xs text-[#0A1838]/50 mt-0.5">
                    {c.role}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Typography — enable once fonts are provided
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#0A1838] mb-6">
              Typography
            </h2>
            <div className={`grid gap-4 ${cols(typography.length)}`}>
              {typography.map((t, i) => (
                <div
                  key={t.font}
                  className="rounded-3xl bg-[#EEF2FF] border border-[#A2AED0]/50 p-6 md:p-8"
                >
                  <p className="font-body text-sm text-[#2F6BFF] mb-5">
                    Typeface {String(i + 1).padStart(2, "0")}
                  </p>
                  <p
                    style={{ fontFamily: `"${t.font}", ${t.family}` }}
                    className="leading-tight break-words text-[#0A1838] text-3xl md:text-4xl"
                  >
                    {t.sample}
                  </p>
                  <p
                    style={{ fontFamily: `"${t.font}", ${t.family}` }}
                    className="text-sm text-[#0A1838]/60 mt-4 break-words leading-relaxed"
                  >
                    ABCDEFGHIJKLMNOPQRSTUVWXYZ
                    <br />
                    abcdefghijklmnopqrstuvwxyz 0123456789
                  </p>
                  <div className="mt-6 pt-4 border-t border-[#0A1838]/10">
                    <p className="text-sm text-[#0A1838]/65">{t.font}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
          */}

          {/* Outcome */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#0A1838] mb-6">
              Outcome
            </h2>
            <p className="font-body text-base text-[#0A1838]/75 leading-relaxed mb-8 max-w-3xl">
              The new Axiomvee website is live: structured, visually consistent
              and responsive on every screen, and a far more credible face for
              a verification-focused staffing business.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { num: "2", desc: "months from first layout to live launch" },
                { num: "3", desc: "device layouts: desktop, tablet and mobile" },
                { num: "1", desc: "person handling design, development and launch" },
                { num: "100%", desc: "of the old layout, colour and type system replaced" },
              ].map((item) => (
                <div
                  key={item.desc}
                  className="bg-[#EEF2FF] border border-[#A2AED0]/50 rounded-2xl p-5"
                >
                  <p className="font-display text-3xl md:text-4xl font-light text-[#2F6BFF] mb-2">
                    {item.num}
                  </p>
                  <p className="font-body text-xs md:text-sm text-[#0A1838]/70 leading-snug">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Learnings */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#0A1838] mb-6">
              What I took away
            </h2>
            <div className="space-y-0 divide-y divide-[#A2AED0]/50 border border-[#A2AED0]/50 rounded-2xl overflow-hidden">
              {learnings.map((l) => (
                <div key={l.title} className="flex gap-5 px-6 py-5 bg-[#EEF2FF]">
                  <div className="w-1 rounded-full bg-gradient-to-b from-[#2F6BFF] to-[#B08D3C] shrink-0" />
                  <div>
                    <p className="font-body text-sm font-medium text-[#0A1838] mb-1.5">
                      {l.title}
                    </p>
                    <p className="font-body text-sm text-[#0A1838]/70 leading-relaxed">
                      {l.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Tools */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#0A1838] mb-6">
              Tools used
            </h2>
            <div className="flex flex-wrap gap-2">
              {tools.map((t) => (
                <span
                  key={t}
                  className="font-body text-sm px-4 py-2 border border-[#0A1838]/20 rounded-full text-[#0A1838]/80"
                >
                  {t}
                </span>
              ))}
            </div>
          </section>

          {/* CTA */}
          <div className="bg-[#060F27] rounded-3xl p-8 flex flex-wrap gap-4 items-center justify-between">
            <div>
              <p className="font-display text-2xl font-light text-white mb-1">
                See it live
              </p>
              <p className="font-body text-sm text-white/50">
                Explore the finished Axiomvee website.
              </p>
            </div>
            <a
              href={LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-body text-sm px-6 py-3 bg-[#2F6BFF] text-white rounded-full hover:bg-[#1f55dd] transition-colors"
            >
              Visit axiomvee.com →
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}