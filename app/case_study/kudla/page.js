import Link from "next/link";

const painPoints = [
  "Don't know which bus to board or which route it takes",
  "No single unified app — switching between tools or relying on memory",
  "Difficult to find nearby hotels or restaurants while travelling",
  "Tourist information missing for places in the region",
  "Hard to know ticket fares before boarding",
];

const features = [
  { label: "Bus routes", pct: 86 },
  { label: "Bus fare details", pct: 71 },
  { label: "Tourist places", pct: 71 },
  { label: "Nearby restaurants", pct: 57 },
  { label: "Nearby hotels", pct: 57 },
  { label: "Emergency contacts", pct: 57 },
  { label: "Saved favourite places", pct: 43 },
];

const personas = [
  {
    initial: "S",
    name: "The Student Commuter",
    role: "19–25 · Bus-dependent · Daily commuter",
    need: "Needs to know exactly which bus goes where before leaving home. Values accuracy and wants the app to work in Kannada/Tulu and English.",
  },
  {
    initial: "P",
    name: "The Working Professional",
    role: "36–50 · Personal vehicle · Occasional bus user",
    need: "Rarely uses buses but needs tourist and dining info when exploring. Prefers a clean, map-style interface. Quick to discard cluttered UIs.",
  },
  {
    initial: "R",
    name: "The Long-time Resident",
    role: "36–50+ · Bus-dependent · Routine traveller",
    need: "Knows the city well but struggles when routes change. Wants live arrival info and clear route maps without having to ask around.",
  },
  {
    initial: "V",
    name: "The Visitor",
    role: "Any age · New to the city · Low confidence",
    need: "Completely unfamiliar with the city. Needs tourist info, nearby places, and transport guidance — all in one place.",
  },
];

const processSteps = [
  {
    index: "01",
    title: "Information architecture",
    desc: "The app was designed without a bottom navigation bar to keep the interface simple and direct. Instead, the homepage used six navigation cards leading to key sections such as bus routes, fares, hotels, restaurants, and tourist places. A search bar was placed prominently on the home screen, allowing users to enter routes and identify the correct bus number quickly.",
  },
  {
    index: "02",
    title: "Wireframing the core flow",
    desc: "The process began with paper sketches to rapidly explore layouts and flows before moving into Figma. The landing page was designed first to establish the visual direction and app identity. From there, route search, journey details, and route information screens were developed to prioritise ease of navigation for daily commuters.",
  },
  {
    index: "03",
    title: "Language & accessibility",
    desc: "User feedback highlighted the importance of supporting local users more effectively. This led to the addition of a Kannada language toggle along with an emergency contact feature accessible from the top section of the interface, improving usability during travel situations.",
  },
  {
    index: "04",
    title: "UI direction",
    desc: "The interface followed a clean and minimal design direction inspired by Mangalore's coastal identity. Pastel blue tones were used to reflect the sea and maintain a calm visual experience, while minimal typography and uncluttered layouts helped keep navigation clear and functional.",
  },
];

const learnings = [
  {
    title: "Strong consensus simplifies design decisions",
    body: "When participants overwhelmingly agree on the same priority feature, it removes ambiguity and gives you permission to make bold product decisions. This research taught me to lean into strong signals rather than designing for every edge case equally.",
  },
  {
    title: "Local context demands local nuance",
    body: "The unprompted mention of Kannada and Tulu language support was a reminder that designing for a specific geography means designing for its culture. Features that seem optional from the outside can be the difference between adoption and abandonment.",
  },
  {
    title: "Surveys are a starting point, not a conclusion",
    body: "The research raised as many questions as it answered — particularly around the gap between occasional and frequent bus users. A follow-up round of interviews with participants who opted in for testing would sharpen the wireframes before any high-fidelity work begins.",
  },
];

export const metadata = {
  title: "Namma Kudla Case Study — K Pranamya Anchan",
  description:
    "A deep dive into designing Namma Kudla — a travel guide for Mangalore solving local transport confusion.",
};

export default function KudlaCaseStudy() {
  return (
    <main className="min-h-screen bg-[#fafaf8]">
      {/* Hero */}
      <div className="bg-[#1a1a2e] px-6 md:px-16 pt-24 pb-20 relative overflow-hidden">
        <div
          className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-20 pointer-events-none"
          style={{
            background: "radial-gradient(circle, #7c5cfa, transparent)",
          }}
        />

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="flex flex-col items-start gap-6 mb-12">
            <Link
              href="/#casestudy"
              className="inline-flex items-center gap-2 font-body text-sm text-white/40 hover:text-[#b8aaff] transition-colors"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Back to Portfolio
            </Link>

            <span className="inline-block font-mono text-xs text-[#b8aaff] bg-white/10 px-3 py-1 rounded-full tracking-widest uppercase">
              Case Study · UI/UX Design · Ongoing
            </span>
          </div>

          <h1 className="font-display text-6xl md:text-8xl font-light text-white leading-[0.95] mb-6">
            Namma
            <br />
            <span className="italic text-[#b8aaff]">Kudla</span>
          </h1>
          <p className="font-body text-base text-white/50 max-w-xl leading-relaxed mb-10">
            Designing a travel companion for Mangalore that makes local bus
            navigation intuitive for tourists and daily commuters alike.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Role", value: "UI/UX Designer" },
              { label: "Tools", value: "Google Forms · Figma" },
              { label: "Timeline", value: "Ongoing" },
              { label: "Platform", value: "Mobile App" },
            ].map((m, i) => (
              <div
                key={i}
                className="bg-white/5 rounded-2xl p-4 border border-white/10"
              >
                <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-1">
                  {m.label}
                </p>
                <p className="font-body text-sm text-white/80">{m.value}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-3 mt-10">
            <a
              href="https://www.figma.com/proto/ndOXsD0DgwaGzAKpgVTeX4/Namma-Kudla?node-id=0-1&t=v8y5imqdor3NuSIT-1"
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
              View Prototype
            </a>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-4xl mx-auto px-6 md:px-16 py-20 space-y-20">

        {/* 01 — Problem */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-8 h-8 rounded-full bg-[#ede9ff] flex items-center justify-center font-mono text-xs text-[#7c5cfa]">
              01
            </div>
            <p className="font-mono text-xs text-[#7c5cfa] tracking-widest uppercase">
              The Problem
            </p>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-6">
            Getting around Mangalore
            <br />
            <span className="italic text-[#7c5cfa]">
              shouldn't be a mystery.
            </span>
          </h2>
          <p className="font-body text-base text-[#1a1a2e]/65 leading-relaxed mb-6">
            Mangalore is a vibrant coastal city with a dense, multi-operator
            bus network — yet locals and visitors alike struggle to navigate
            it. No single app unifies bus routes, fares, and point-of-interest
            discovery. Commuters piece together information from memory,
            word-of-mouth, and generic navigation tools that don't account for
            local routes.
          </p>
          <p className="font-body text-base text-[#1a1a2e]/65 leading-relaxed mb-10">
            Namma Kudla was conceived to close that gap: a single, clean app
            built specifically for this region. My role was to validate the
            problem space, understand user needs through a structured survey,
            and translate those findings into a prioritised design direction.
          </p>

          <div className="mt-4 grid md:grid-cols-3 gap-4">
            {[
              {
                icon: "🚌",
                title: "Route Confusion",
                desc: "No consolidated resource for local bus routes and stops.",
              },
              {
                icon: "🗺️",
                title: "Tourist Gaps",
                desc: "Hidden gems and local spots are hard to discover without insider knowledge.",
              },
              {
                icon: "🏨",
                title: "Stay Discovery",
                desc: "Accommodation options scattered across multiple platforms with no local context.",
              },
            ].map((p, i) => (
              <div key={i} className="bg-[#ede9ff] rounded-2xl p-6">
                <span className="text-2xl mb-3 block">{p.icon}</span>
                <p className="font-body text-sm font-medium text-[#1a1a2e] mb-2">
                  {p.title}
                </p>
                <p className="font-body text-xs text-[#1a1a2e]/60 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 02 — Research */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-8 h-8 rounded-full bg-[#ede9ff] flex items-center justify-center font-mono text-xs text-[#7c5cfa]">
              02
            </div>
            <p className="font-mono text-xs text-[#7c5cfa] tracking-widest uppercase">
              Research & Discovery
            </p>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-6">
            Understanding who
            <br />
            <span className="italic text-[#7c5cfa]">actually uses this.</span>
          </h2>
          <p className="font-body text-base text-[#1a1a2e]/65 leading-relaxed mb-8">
            I ran a structured survey across students, working professionals,
            and local residents of different age groups. The findings were
            consistent — people aren't lost because they don't know the city;
            they're lost because the information isn't available in one
            accessible place.
          </p>

          {/* Stat pills */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            {[
              { num: "71%", label: "struggle with bus routes" },
              { num: "86%", label: "want routes as top feature" },
              { num: "96%", label: "have never used a Mangalore travel app" },
              { num: "57%", label: "opted in to test the prototype" },
            ].map((s) => (
              <div
                key={s.num}
                className="bg-white border border-[#ede9ff] rounded-2xl p-4 md:p-5 text-center"
              >
                <p className="font-display text-2xl md:text-3xl font-light text-[#7c5cfa]">
                  {s.num}
                </p>
                <p className="font-body text-xs text-[#1a1a2e]/50 mt-1 leading-snug">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          {/* Pain points */}
          <p className="font-body text-sm font-medium text-[#1a1a2e] mb-3">
            Top pain points
          </p>
          <ul className="space-y-0 divide-y divide-[#ede9ff] border border-[#ede9ff] rounded-2xl overflow-hidden mb-8">
            {painPoints.map((p, i) => (
              <li key={i} className="flex items-start gap-3 px-5 py-3.5 bg-white">
                <span className="font-mono text-[#b8aaff] text-xs mt-0.5 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-body text-[#1a1a2e]/65 text-xs md:text-sm leading-snug">
                  {p}
                </span>
              </li>
            ))}
          </ul>

          {/* Feature bars */}
          <p className="font-body text-sm font-medium text-[#1a1a2e] mb-4">
            Features participants wanted most
          </p>
          <div className="space-y-3 mb-8">
            {features.map((f) => (
              <div key={f.label} className="flex items-center gap-3">
                <span className="font-body text-[#1a1a2e]/65 text-xs md:text-sm w-36 shrink-0">
                  {f.label}
                </span>
                <div className="flex-1 h-1.5 bg-[#ede9ff] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#7c5cfa] rounded-full"
                    style={{ width: `${f.pct}%` }}
                  />
                </div>
                <span className="font-mono text-[#b8aaff] text-xs w-8 text-right">
                  {f.pct}%
                </span>
              </div>
            ))}
          </div>

          {/* Quotes */}
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                quote:
                  "It is difficult for outsiders or occasional commuters to find accurate, real-time city bus routes — also tracking auto rickshaw fares.",
                attr: "Survey participant · 19–25 · Student",
              },
              {
                quote:
                  "A feature where entering a starting point and destination instantly shows which buses to take, their stops, and estimated arrival time.",
                attr: "Survey participant · 19–25 · Student",
              },
            ].map((q, i) => (
              <div
                key={i}
                className="bg-white border border-[#ede9ff] rounded-2xl p-7"
              >
                <p className="font-mono text-xs text-[#7c5cfa] tracking-widest uppercase mb-3">
                  {q.attr}
                </p>
                <p className="font-display italic text-xl text-[#1a1a2e]/70 leading-snug">
                  "{q.quote}"
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 03 — User Understanding */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-8 h-8 rounded-full bg-[#ede9ff] flex items-center justify-center font-mono text-xs text-[#7c5cfa]">
              03
            </div>
            <p className="font-mono text-xs text-[#7c5cfa] tracking-widest uppercase">
              User Understanding
            </p>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-6">
            Understanding who
            <br />
            <span className="italic text-[#7c5cfa]">we're designing for.</span>
          </h2>
          <p className="font-body text-base text-[#1a1a2e]/65 leading-relaxed mb-8">
            Four distinct user archetypes emerged from the research, each with a
            different relationship to the city and its transit system. Despite
            their differences, all archetypes converge on the same primary need:
            know which bus to take, from where, to reach a destination.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {personas.map((p) => (
              <div
                key={p.name}
                className="bg-white border border-[#ede9ff] rounded-2xl p-6"
              >
                <div className="w-9 h-9 rounded-full bg-[#ede9ff] flex items-center justify-center font-mono text-sm text-[#7c5cfa] font-medium mb-4">
                  {p.initial}
                </div>
                <p className="font-body text-sm font-medium text-[#1a1a2e] mb-0.5">
                  {p.name}
                </p>
                <p className="font-mono text-xs text-[#b8aaff] tracking-wide mb-3">
                  {p.role}
                </p>
                <p className="font-body text-xs md:text-sm text-[#1a1a2e]/60 leading-relaxed">
                  {p.need}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 04 — Design Process */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-8 h-8 rounded-full bg-[#ede9ff] flex items-center justify-center font-mono text-xs text-[#7c5cfa]">
              04
            </div>
            <p className="font-mono text-xs text-[#7c5cfa] tracking-widest uppercase">
              Design Decisions
            </p>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-6">
            Making it feel
            <br />
            <span className="italic text-[#7c5cfa]">effortlessly local.</span>
          </h2>
          <p className="font-body text-base text-[#1a1a2e]/65 leading-relaxed mb-8">
            With research pointing clearly to bus routes as the core problem,
            the design process focused on reducing friction from "I want to go
            somewhere" to "here's exactly which bus to take." The secondary
            layer — restaurants, hotels, tourist spots — was structured as
            discovery, not navigation, keeping the mental model simple.
          </p>

          <div className="space-y-0 divide-y divide-[#ede9ff] border border-[#ede9ff] rounded-2xl overflow-hidden">
            {processSteps.map((s) => (
              <div key={s.index} className="flex gap-5 px-6 py-5 bg-white">
                <span className="font-mono text-[#b8aaff] text-xs shrink-0 pt-0.5">
                  {s.index}
                </span>
                <div>
                  <p className="font-body text-sm font-medium text-[#1a1a2e] mb-1.5">
                    {s.title}
                  </p>
                  <p className="font-body text-xs md:text-sm text-[#1a1a2e]/60 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 05 — Impact */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-8 h-8 rounded-full bg-[#ede9ff] flex items-center justify-center font-mono text-xs text-[#7c5cfa]">
              05
            </div>
            <p className="font-mono text-xs text-[#7c5cfa] tracking-widest uppercase">
              Current Status & Outcomes
            </p>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-6">
            Still evolving,
            <br />
            <span className="italic text-[#7c5cfa]">always improving.</span>
          </h2>
          <p className="font-body text-base text-[#1a1a2e]/65 leading-relaxed mb-8">
            The survey itself generated early traction — a majority of
            participants volunteered their emails to test the prototype,
            representing genuine interest before a single screen was built.
            Namma Kudla is an ongoing project. The current prototype covers the
            core bus-route search and tourist spot discovery flows. Upcoming
            work includes usability testing with real Mangaloreans, an
            accommodation listing module, and exploring feasibility of a live
            KSRTC data integration.
          </p>

          <div className="grid grid-cols-2 gap-3">
            {[
              {
                num: "57%",
                desc: "of participants opted into prototype testing — genuine demand before any screen was built",
              },
              {
                num: "100%",
                desc: "agreement that bus routes are the #1 priority — zero ambiguity in product direction",
              },
              {
                num: "4",
                desc: "distinct user archetypes validated across age groups with aligned core needs",
              },
              {
                num: "0",
                desc: "existing apps mentioned as adequate — the market gap is confirmed and uncontested",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="bg-white border border-[#ede9ff] rounded-2xl p-5"
              >
                <p className="font-display text-3xl md:text-4xl font-light text-[#7c5cfa] mb-2">
                  {item.num}
                </p>
                <p className="font-body text-xs md:text-sm text-[#1a1a2e]/60 leading-snug">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 06 — Learnings */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-8 h-8 rounded-full bg-[#ede9ff] flex items-center justify-center font-mono text-xs text-[#7c5cfa]">
              06
            </div>
            <p className="font-mono text-xs text-[#7c5cfa] tracking-widest uppercase">
              Learnings
            </p>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1a2e] mb-6">
            What I
            <br />
            <span className="italic text-[#7c5cfa]">took away.</span>
          </h2>

          <div className="space-y-0 divide-y divide-[#ede9ff] border border-[#ede9ff] rounded-2xl overflow-hidden">
            {learnings.map((l) => (
              <div key={l.title} className="flex gap-5 px-6 py-5 bg-white">
                <div className="w-1 rounded-full bg-gradient-to-b from-[#7c5cfa] to-[#b8aaff] flex-shrink-0" />
                <div>
                  <p className="font-body text-sm font-medium text-[#1a1a2e] mb-1.5">
                    {l.title}
                  </p>
                  <p className="font-body text-xs md:text-sm text-[#1a1a2e]/60 leading-relaxed">
                    {l.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="bg-[#1a1a2e] rounded-3xl p-8 flex flex-wrap gap-4 items-center justify-between">
          <div>
            <p className="font-display text-2xl font-light text-white mb-1">
              Want to see the prototype?
            </p>
            <p className="font-body text-sm text-white/40">
              Interact with the live Figma prototype.
            </p>
          </div>
          <a
            href="https://www.figma.com/proto/ndOXsD0DgwaGzAKpgVTeX4/Namma-Kudla?node-id=0-1&t=v8y5imqdor3NuSIT-1"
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
            Open Prototype
          </a>
        </div>

        {/* Back */}
        <div className="pt-4 border-t border-[#ede9ff] flex justify-between items-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-body text-sm text-[#1a1a2e]/50 hover:text-[#7c5cfa] transition-colors"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to Portfolio
          </Link>
          <Link
            href="/project/kudla"
            className="font-body text-sm text-[#7c5cfa] hover:opacity-70 transition-opacity"
          >
            Project Overview →
          </Link>
        </div>
      </div>
    </main>
  );
}