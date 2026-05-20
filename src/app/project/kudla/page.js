import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";

const tag = [
  {
    tags: [
      "Travel Guidance App",
      "UI/UX Design",
      "Figma Prototype",
      "Mobile App Design",
    ],
  },
];

const tech = [{ name: "Figma", icon: "/tech/figma.png" }];

export default function NammaKudla() {
  return (
    <section className="w-full pt-5 md:pt-5 pb-14 md:pb-10 bg-[#F7F4FA]">
      {/* Main Container */}
      <div className="w-[90%] md:w-[50%] mx-auto px-4 sm:px-6 mb-10">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#7A659F] hover:text-[#3B2A57] transition mb-5 md:mb-8"
        >
          <ArrowLeft size={18} />
          <span className="text-sm">Back</span>
        </Link>

        {/* Project Image */}
        <div className="w-full rounded-2xl overflow-hidden">
          <img
            src="/projects/kudla.png"
            alt="Namma Kudla"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Title + Stack + Button */}
        <div className="flex flex-row md:items-center md:justify-between gap-6 mt-4 md:mt-8">
          {/* Left Side */}
          <div className="flex flex-col gap-2 md:gap-4">
            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-semibold text-[#3B2A57]">
              Namma Kudla
            </h1>

            {/* Tech Stack */}
            <div className="flex gap-2 flex-wrap">
              {" "}
              {/* mt-2 */}
              {tech.map((t, i) => (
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
          </div>

          {/* Right Side Button */}
          <div className="md:self-start self-start ml-auto">
            {/* <a
              href="https://www.figma.com/proto/ndOXsD0DgwaGzAKpgVTeX4/Namma-Kudla?node-id=0-1&t=GMA4zew3AStKVmzn-1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#5A467D] hover:bg-[#3B2A57] text-white px-3 md:px-4 py-2 md:py-2.5 text-xs md:text-sm rounded-xl transition-all"
            >
              View Prototype
              <ExternalLink className="w-4 h-4 md:w-[18px] md:h-[18px]" />
            </a> */}
            <p className="inline-flex items-center gap-2 bg-[#5A467D] hover:bg-[#3B2A57] text-white px-3 md:px-4 py-2 md:py-2.5 text-xs md:text-sm rounded-xl transition-all">
              Ongoing Project
            </p>
          </div>
        </div>

        {/* Dashed Divider */}
        <div className="border-t-2 border-dashed border-[#CCBBDB] my-6 md:my-8"></div>

        {/* Tags */}
        <div className="flex flex-wrap gap-3">
          {tag.map((item, index) =>
            item.tags.map((t, i) => (
              <span
                key={`${index}-${i}`}
                className="flex items-center gap-2 px-2 py-1 md:px-3 md:py-1.5 bg-[#E4D9EE]/40 text-[#5A467D]/60 border-2 border-dashed border-[#CCBBDB] rounded-full text-xs md:text-xs whitespace-nowrap"
              >
                {t}
              </span>
            )),
          )}
        </div>

        {/* Description */}
        <div className="mt-6 md:mt-8 space-y-4 md:space-y-6">
          <p className="text-[#7A659F] leading-6.5 md:leading-8 text-sm text-justify md:text-base font-semibold">
            Exploring a city should feel exciting—not confusing.
          </p>
          <p className="text-[#7A659F] leading-6.5 md:leading-8 text-sm text-justify md:text-base">
            Namma Kudla is a travel-focused UI/UX prototype designed to simplify
            navigation in Mangalore, a growing coastal city with increasing
            tourist activity. Despite its popularity, exploring the
            city—especially using public buses—can be confusing due to the lack
            of a single platform that provides clear information on routes,
            fares, and nearby places. Users often depend on asking locals,
            making the process time-consuming and inefficient.
          </p>
          <p className="text-[#7A659F] leading-6.5 md:leading-8 text-sm text-justify md:text-base">
            Approaching this problem with a user-first mindset, I started with a
            simple idea: bringing all essential travel information in Mangalore
            into one accessible platform. To validate this, I spoke with
            students and travelers to understand their pain points. The key
            needs that emerged were quick access to bus details, simple
            navigation, and information about nearby hotels and restaurants.
            Based on these insights, I designed a streamlined user flow—Search →
            View Bus Details → Explore Nearby—focusing on reducing user effort
            and eliminating confusion.
          </p>
          <p className="text-[#7A659F] leading-6.5 md:leading-8 text-sm text-justify md:text-base">
            The design process began with low-fidelity wireframes created in
            Figma, prioritizing layout clarity and intuitive navigation before
            moving into visual design. The UI was inspired by Mangalore's
            coastal identity, using soft blues and calm tones to create a
            relaxed and approachable feel. I maintained a clean, minimal layout
            with easy-to-scan screens, simple navigation, and clear typography
            to ensure accessibility across different age groups. The goal was to
            make the app feel calm, simple, and genuinely helpful.
          </p>
        </div>
      </div>
    </section>
  );
}
