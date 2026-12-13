import { Fragment } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export const metadata = {
  title: "Essence and Flavours — K Pranamya Anchan",
  description:
    "Designed, developed and launched the website for Essence and Flavours, a Bangalore home bakery, end to end at Brandquake.",
};

const LIVE_URL = "https://essenceandflavours.in/";

/* ─────────────────────────────────────────────────────────────
   EDIT THESE LISTS
   Images, colours, typography and copy for Essence and Flavours.
   Until the brand colours are added, the page uses the portfolio's
   default purple theme so it still looks finished.
   ───────────────────────────────────────────────────────────── */

// Device screens. Save them in /public/projects/enf/
const devices = [
  {
    label: "Desktop",
    src: "/projects/enf/home-web.png",
    alt: "Essence and Flavours homepage on desktop",
  },
  {
    label: "Tablet",
    src: "/projects/enf/home-tab.png",
    alt: "Essence and Flavours homepage on tablet",
  },
  {
    label: "Mobile",
    src: "/projects/enf/home-mobile.png",
    alt: "Essence and Flavours homepage on mobile",
  },
];

/* COLOUR SYSTEM — waiting for the palette. Uncomment this block and the
   Colour system <section> below once the colours are final.

const palette = [
  { name: "NAME", hex: "#000000", role: "Role" },
  { name: "NAME", hex: "#000000", role: "Role" },
  { name: "NAME", hex: "#000000", role: "Role" },
];
*/

/* TYPOGRAPHY — waiting for fonts. Uncomment this block, the <link> in the
   return, and the Typography <section> below once the fonts are final.

const typography = [
  { font: "FONT NAME", family: "sans-serif", weights: "400;500;600", sample: "Eggless and sugar-free bakes." },
  { font: "FONT NAME", family: "sans-serif", weights: "400;600", sample: "Essence and Flavours" },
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
    icon: "🌐",
    title: "No website",
    desc: "The bakery had no online home of its own, so there was nowhere to send people who wanted to learn more.",
  },
  {
    icon: "📱",
    title: "Reliant on delivery apps",
    desc: "Orders came through Zomato, Ownly and Swiggy, which meant sharing the spotlight with every other listing on those platforms.",
  },
  {
    icon: "🌿",
    title: "A specialty that needs telling",
    desc: "Pure veg, eggless and sugar-free bakes made with dates and almonds are hard to explain in a short app listing.",
  },
  {
    icon: "🔍",
    title: "Customers look for websites",
    desc: "People often search for a website before trusting a food business, and without one the bakery was missing that audience.",
  },
];

const ownership = ["Understanding the brand", "UI Design in Figma", "Development in Next.js", "Launch"];

const designCards = [
  {
    title: "Warm and Appetising",
    desc: "The look was shaped around a home bakery: inviting and homely, so the food and the care behind it come through first.",
  },
  {
    title: "Specialities Up Front",
    desc: "Eggless, pure veg and sugar-free are the bakery's difference, so the design makes them easy to spot rather than buried.",
  },
  {
    title: "Trust for Every Customer",
    desc: "Parents, diabetic customers and the health-conscious all need clarity about ingredients, so the layout keeps information clear and honest.",
  },
  {
    title: "Responsive Across Devices",
    desc: "Layouts were designed and built for desktop, tablet and mobile so customers get a consistent experience wherever they browse.",
  },
];

const buildNotes = [
  {
    index: "01",
    title: "Understanding the brand",
    desc: "Started by understanding the bakery, its speciality range and its customers, from kids to diabetic and health-conscious buyers, so the website could speak to each of them.",
  },
  {
    index: "02",
    title: "Designing in Figma",
    desc: "Layouts for the homepage and key pages were designed in Figma across desktop, tablet and mobile, settling structure, spacing and content flow before any code was written.",
  },
  {
    index: "03",
    title: "Developing in Next.js",
    desc: "The approved designs were built as a React/Next.js website with reusable components and responsive breakpoints, keeping the build consistent and easy to maintain.",
  },
  {
    index: "04",
    title: "Launch",
    desc: "Tested across screen sizes and launched live at essenceandflavours.in, handling the whole process from first concept to deployment on my own.",
  },
];

const learnings = [
  {
    title: "A website gives a brand its own voice",
    body: "On delivery apps every bakery looks similar. Owning a website let the brand tell its full story, from its ingredients to its eggless and sugar-free speciality.",
  },
  {
    title: "Owning design and development removes friction",
    body: "Designing and building the same site meant no hand-off gaps. I could adjust a layout in code the moment it didn't feel right.",
  },
  {
    title: "Food brands run on trust",
    body: "For customers with dietary needs, clear information matters as much as good looks. Every section was built to be honest, readable and easy to scan.",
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
        <div className="rounded-xl bg-[#2a2a44] border border-white/15 shadow-[0_30px_70px_rgba(26,26,46,0.28)] overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-[#1a1a2e] border-b border-white/10">
            <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
            <span className="flex-1 mx-3 rounded-md bg-[#0f0f1f] px-3 py-1 text-center font-body text-[10px] text-white/60">
              essenceandflavours.in
            </span>
          </div>
          <div className="bg-[#f3f0ff]">{img}</div>
        </div>
        {/* monitor stand */}
        <div className="mx-auto h-3 w-[16%] bg-gradient-to-b from-[#3a3a5a] to-[#2a2a44]" />
        <div className="mx-auto h-1.5 w-[34%] rounded-b-xl bg-[#3a3a5a]" />
      </div>
    );
  }

  if (type === "tablet") {
    return (
      <div className="relative rounded-[1.6rem] bg-[#1a1a2e] p-2.5 border border-[#7c5cfa]/30 shadow-[0_24px_50px_rgba(26,26,46,0.28)]">
        <span className="absolute top-1/2 left-[5px] -translate-y-1/2 w-1 h-1 rounded-full bg-white/40" />
        <div className="rounded-[1.1rem] overflow-hidden bg-[#f3f0ff]">{img}</div>
      </div>
    );
  }

  return (
    <div className="relative rounded-[2rem] bg-[#1a1a2e] p-2 border border-[#7c5cfa]/30 shadow-[0_24px_50px_rgba(26,26,46,0.28)]">
      <span className="absolute top-3.5 left-1/2 -translate-x-1/2 h-4 w-14 rounded-full bg-[#0f0f1f] z-10" />
      <div className="rounded-[1.5rem] overflow-hidden bg-[#f3f0ff]">{img}</div>
    </div>
  );
}

export default function EssenceAndFlavoursProject() {
  return (
    <>
      {/* <link rel="stylesheet" href={fontsUrl} /> */}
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
                  Live · Web Design &amp; Development
                </span>

                <h1 className="font-display text-6xl md:text-8xl font-light text-white leading-[0.95] mb-6">
                  Essence and
                  <br />
                  <span className="text-[#b8aaff]">Flavours</span>
                </h1>
                <p className="font-body text-base text-white/60 max-w-xl leading-relaxed mb-8">
                  The first website for a Bangalore home bakery known for
                  eggless, pure veg and sugar-free bakes, designed and built
                  from scratch to give the brand its own home beyond the
                  delivery apps.
                </p>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={LIVE_URL}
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
                  { label: "Client", value: "Home Bakery" },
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
                  className="col-span-2 bg-[#7c5cfa]/15 rounded-2xl p-5 border border-[#b8aaff]/30 hover:bg-[#7c5cfa]/25 transition-colors"
                >
                  <p className="font-body text-xs text-white/45 mb-1">Website</p>
                  <p className="font-body text-sm text-[#b8aaff]">
                    essenceandflavours.in ↗
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 space-y-14">
          {/* Brandquake note */}
          <section className="bg-[#f3f0ff] border border-[#cbc1f6] rounded-3xl px-7 py-6 flex gap-5 items-start">
            <div className="w-1 self-stretch rounded-full bg-gradient-to-b from-[#7c5cfa] to-[#b8aaff] shrink-0" />
            <div>
              <p className="font-body text-sm font-medium text-[#1a1a2e] mb-1.5">
                Created at Brandquake
              </p>
              <p className="font-body text-sm text-[#1a1a2e]/70 leading-relaxed">
                This project was delivered while I was working at Brandquake.
              </p>
            </div>
          </section>

          {/* Overview */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-5">
              Overview
            </h2>
            <p className="font-body text-base md:text-lg text-[#1a1a2e]/75 leading-relaxed mb-4">
              Essence and Flavours is a home bakery in Bangalore. It is
              entirely pure vegetarian and best known for its eggless
              tiramisu, eggless bakes and sugar-free range, with healthier
              options made from ingredients like dates and almonds. Its
              customers include kids, diabetic customers and anyone who is
              health-conscious.
            </p>
            <p className="font-body text-base md:text-lg text-[#1a1a2e]/75 leading-relaxed">
              The bakery was selling through Zomato, Ownly and Swiggy but had
              no website of its own. I took on the full project: designing the
              interface in Figma, building it in Next.js and launching it live.
            </p>
          </section>

          {/* Problem */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-6">
              The starting point
            </h2>
            <p className="font-body text-sm md:text-base text-[#1a1a2e]/70 leading-relaxed mb-6 max-w-3xl">
              Orders were coming in through delivery platforms, but the brand
              had no place of its own online. The goal was to reach new
              customers directly, since people so often look for a website
              first.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {problems.map((p) => (
                <div
                  key={p.title}
                  className="bg-[#f3f0ff] border border-[#cbc1f6] rounded-2xl p-6"
                >
                  <span className="text-2xl mb-3 block">{p.icon}</span>
                  <p className="font-body text-sm font-medium text-[#1a1a2e] mb-2">
                    {p.title}
                  </p>
                  <p className="font-body text-sm text-[#1a1a2e]/70 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Ownership flow */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-6">
              My role, end to end
            </h2>
            <div className="flex flex-wrap gap-3 items-center">
              {ownership.map((step, i) => (
                <Fragment key={step}>
                  <div className="bg-[#f3f0ff] border border-[#cbc1f6] rounded-2xl px-5 py-3 text-center">
                    <p className="font-mono text-xs text-[#6b3ef0] mb-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <p className="font-body text-sm font-medium text-[#1a1a2e]">
                      {step}
                    </p>
                  </div>
                  {i < ownership.length - 1 && (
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
            <p className="font-body text-sm text-[#1a1a2e]/70 mt-5 leading-relaxed max-w-3xl">
              No hand-offs between designer and developer: every design decision
              was made with the build in mind, and every build decision was
              checked against the design.
            </p>
          </section>

          {/* Responsive screens */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-6">
              Built for every screen
            </h2>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#f3f0ff] via-[#e9e3ff] to-[#d6ccfa] border border-[#cbc1f6] px-5 md:px-10 pt-10 md:pt-14 pb-8 md:pb-10">
              <div
                className="absolute -top-32 left-1/4 w-[34rem] h-[34rem] rounded-full opacity-25 pointer-events-none"
                style={{ background: "radial-gradient(circle, #b8aaff, transparent 65%)" }}
              />
              <div className="relative z-10 grid md:grid-cols-[2.2fr_1.1fr_0.7fr] gap-10 md:gap-8 items-end">
                {devices.map((d) => {
                  const type = d.label.toLowerCase() === "desktop" ? "desktop" : d.label.toLowerCase() === "tablet" ? "tablet" : "mobile";
                  const width = type === "tablet" ? "max-w-sm" : type === "mobile" ? "max-w-[220px]" : "";
                  return (
                    <figure key={d.label} className={`m-0 w-full mx-auto ${width}`}>
                      <DeviceFrame type={type} src={d.src} alt={d.alt} />
                      <figcaption className="font-body text-xs text-[#1a1a2e]/60 mt-4 text-center">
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
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-6">
              How it came together
            </h2>
            <div className="space-y-0 divide-y divide-[#cbc1f6] border border-[#cbc1f6] rounded-2xl overflow-hidden">
              {buildNotes.map((s) => (
                <div key={s.index} className="flex gap-5 px-6 py-5 bg-[#f3f0ff]">
                  <span className="font-mono text-[#6b3ef0] text-xs shrink-0 pt-0.5">
                    {s.index}
                  </span>
                  <div>
                    <p className="font-body text-sm font-medium text-[#1a1a2e] mb-1.5">
                      {s.title}
                    </p>
                    <p className="font-body text-sm text-[#1a1a2e]/70 leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Visual design */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-6">
              Visual design
            </h2>
            <div className="bg-[#1a1a2e] text-[#f3f0ff] rounded-3xl px-8 py-8 mb-4">
              <p className="font-body text-sm text-[#b8aaff] mb-3">
                Design direction
              </p>
              <p className="font-display text-2xl md:text-3xl font-light leading-snug max-w-2xl">
                Warm and homely, with the bakery&apos;s eggless and sugar-free
                specialities front and centre.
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

          {/* Colour system — enable once the palette is provided
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-6">
              Colour system
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {palette.map((c) => (
                <div key={c.hex}>
                  <div
                    className="h-24 md:h-28 rounded-2xl mb-3 border border-[#1a1a2e]/10"
                    style={{ background: c.hex }}
                  />
                  <p className="font-body text-sm text-[#1a1a2e]/85">{c.name}</p>
                  <p className="font-body text-sm text-[#1a1a2e]/70 mt-0.5">
                    {c.hex}
                  </p>
                  <p className="font-body text-xs text-[#1a1a2e]/50 mt-0.5">
                    {c.role}
                  </p>
                </div>
              ))}
            </div>
          </section>
          */}

          {/* Typography — enable once fonts are provided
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
                    className="leading-tight break-words text-[#1a1a2e] text-3xl md:text-4xl"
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
          */}

          {/* Outcome */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-6">
              Outcome
            </h2>
            <p className="font-body text-base text-[#1a1a2e]/75 leading-relaxed mb-8 max-w-3xl">
              Essence and Flavours now has a live website of its own: clear,
              responsive on every screen and ready to bring in customers
              directly, giving the bakery a presence beyond the delivery apps.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { num: "2", desc: "months from first concept to live launch" },
                { num: "3", desc: "device layouts: desktop, tablet and mobile" },
                { num: "1", desc: "person handling design, development and launch" },
                { num: "0→1", desc: "from no website to a live online presence" },
              ].map((item) => (
                <div
                  key={item.desc}
                  className="bg-[#f3f0ff] border border-[#cbc1f6] rounded-2xl p-5"
                >
                  <p className="font-display text-3xl md:text-4xl font-light text-[#7c5cfa] mb-2">
                    {item.num}
                  </p>
                  <p className="font-body text-xs md:text-sm text-[#1a1a2e]/70 leading-snug">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Learnings */}
          <section>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-6">
              What I took away
            </h2>
            <div className="space-y-0 divide-y divide-[#cbc1f6] border border-[#cbc1f6] rounded-2xl overflow-hidden">
              {learnings.map((l) => (
                <div key={l.title} className="flex gap-5 px-6 py-5 bg-[#f3f0ff]">
                  <div className="w-1 rounded-full bg-gradient-to-b from-[#7c5cfa] to-[#b8aaff] shrink-0" />
                  <div>
                    <p className="font-body text-sm font-medium text-[#1a1a2e] mb-1.5">
                      {l.title}
                    </p>
                    <p className="font-body text-sm text-[#1a1a2e]/70 leading-relaxed">
                      {l.body}
                    </p>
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
                See it live
              </p>
              <p className="font-body text-sm text-white/50">
                Explore the finished Essence and Flavours website.
              </p>
            </div>
            <a
              href={LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-body text-sm px-6 py-3 bg-[#7c5cfa] text-white rounded-full hover:bg-[#6b3ef0] transition-colors"
            >
              Visit essenceandflavours.in →
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}