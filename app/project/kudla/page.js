import Link from "next/link";

export const metadata = {
  title: "Namma Kudla — K Pranamya Anchan",
};

export default function KudlaProject() {
  return (
    <main className="min-h-screen bg-[#fafaf8]">
      {/* Hero */}
      <div className="px-6 md:px-16 pt-28 pb-16 max-w-4xl mx-auto">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-body text-sm text-[#1a1a2e]/40 hover:text-[#7c5cfa] transition-colors mb-12"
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

        <div className="flex flex-wrap items-center gap-3 mb-7">
          <span className="font-mono text-xs text-[#7c5cfa] bg-[#ede9ff] px-3 py-1 rounded-full tracking-widest uppercase">
            Ongoing · UI/UX
          </span>
        </div>

        <h1 className="font-display text-7xl md:text-8xl font-light text-[#1a1a2e] leading-[0.9] mb-5">
          Namma
          <br />
          <span className="italic text-[#7c5cfa]">Kudla</span>
        </h1>
        <p className="font-body text-base text-[#1a1a2e]/50 max-w-xl leading-relaxed mb-10">
          A travel-focused UI/UX prototype that brings all essential Mangalore
          travel information — bus routes, nearby places, accommodation — into
          one calm, accessible platform.
        </p>

        <div className="flex flex-wrap gap-3">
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
          <Link
            href="/case_study/kudla"
            className="inline-flex items-center gap-2 font-body text-sm px-6 py-3 border border-[#ede9ff] text-[#6b3ef0] rounded-full hover:bg-[#ede9ff] transition-colors"
          >
            Read Case Study →
          </Link>
        </div>
      </div>

      {/* Meta strip */}
      <div className="max-w-4xl mx-auto px-6 md:px-16 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-[#ede9ff]">
        {[
          { label: "Tool", value: "Figma" },
          { label: "Platform", value: "Mobile App" },
          { label: "Status", value: "Ongoing" },
        ].map((m) => (
          <div key={m.label}>
            <p className="font-mono text-xs text-[#1a1a2e]/30 tracking-widest uppercase mb-1">
              {m.label}
            </p>
            <p className="font-body text-sm text-[#1a1a2e]/80">{m.value}</p>
          </div>
        ))}
      </div>

      {/* Body */}
      <div className="max-w-4xl mx-auto px-6 md:px-16 py-20 space-y-16">
        {/* Problem */}
        <section>
          <p className="font-mono text-xs text-[#7c5cfa] tracking-[0.2em] uppercase mb-5">
            Overview
          </p>
          <p className="font-body text-base text-[#1a1a2e]/65 leading-relaxed mb-5">
            Mangalore is a growing coastal city with increasing tourist activity
            — but exploring it, especially by public bus, is unnecessarily
            confusing. There's no single platform that clearly explains routes,
            fares, and nearby points of interest. Users end up asking locals or
            switching between multiple apps, making the experience inefficient
            and anxiety-inducing.
          </p>
        </section>

        {/* User Flow */}
        <section>
          <p className="font-mono text-xs text-[#7c5cfa] tracking-[0.2em] uppercase mb-6">
            Core User Flow
          </p>
          <div className="flex flex-wrap gap-3 items-center">
            {[
              "Search",
              "View Bus Details",
              "Explore Nearby",
              "Plan Travel",
            ].map((step, i, arr) => (
              <>
                <div
                  key={step}
                  className="bg-[#ede9ff] rounded-xl px-5 py-3 text-center"
                >
                  <p className="font-mono text-xs text-[#7c5cfa] mb-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="font-body text-sm font-medium text-[#1a1a2e]">
                    {step}
                  </p>
                </div>
                {i < arr.length - 1 && (
                  <svg
                    key={`arrow-${i}`}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#b8aaff"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                )}
              </>
            ))}
          </div>
          <p className="font-body text-sm text-[#1a1a2e]/50 mt-4 leading-relaxed">
            The flow was designed to reduce user effort at every step — moving
            from intent (search) to information (bus details) to context (nearby
            places) to action (plan), without unnecessary detours.
          </p>
        </section>

        {/* Design */}
        <section>
          <p className="font-mono text-xs text-[#7c5cfa] tracking-[0.2em] uppercase mb-5">
            Visual Design
          </p>
          <div className="bg-[#ede9ff] rounded-3xl px-8 py-8 mb-6">
            <p className="font-mono text-xs text-[#7c5cfa] tracking-widest uppercase mb-4">
              Design Inspiration
            </p>
            <p className="font-display italic text-2xl md:text-3xl text-[#1a1a2e]/75 leading-snug max-w-lg">
              Mangalore's coastal identity — soft blues, calm tones, a relaxed
              and approachable feel.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {[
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
            ].map((d) => (
              <div
                key={d.title}
                className="bg-white border border-[#ede9ff] rounded-2xl p-6"
              >
                <p className="font-body text-sm font-medium text-[#1a1a2e] mb-2">
                  {d.title}
                </p>
                <p className="font-body text-xs text-[#1a1a2e]/55 leading-relaxed">
                  {d.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Stack */}
        <section>
          <p className="font-mono text-xs text-[#1a1a2e]/30 tracking-widest uppercase mb-4">
            Tools Used
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              "Figma",
              "Interactive Prototyping",
              "Wireframing",
              "User Research",
            ].map((t) => (
              <span
                key={t}
                className="font-mono text-xs px-3 py-1.5 border border-[#ede9ff] rounded-full text-[#6b3ef0] bg-white"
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
            <p className="font-body text-sm text-white/40">
              Read the full case study or explore the prototype.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/case_study/kudla"
              className="inline-flex items-center gap-2 font-body text-sm px-6 py-3 bg-[#7c5cfa] text-white rounded-full hover:bg-[#6b3ef0] transition-colors"
            >
              Full Case Study →
            </Link>
            <a
              href="https://www.figma.com/proto/ndOXsD0DgwaGzAKpgVTeX4/Namma-Kudla?node-id=0-1&t=v8y5imqdor3NuSIT-1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-body text-sm px-6 py-3 border border-white/20 text-white/70 rounded-full hover:bg-white/10 transition-colors"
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

        <div className="pt-4 border-t border-[#ede9ff]">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-body text-sm text-[#1a1a2e]/40 hover:text-[#7c5cfa] transition-colors"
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
            Back to Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
