import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";

const tag = [
  {
    tags: [
      "Music Recommendation App",
      "UI/UX Design",
      "Figma Prototype",
      "Mobile App Design",
    ],
  },
];

const tech = [{ name: "Figma", icon: "/tech/figma.png" }];

export default function GrooveX() {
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
            src="/projects/groovex.png"
            alt="GrooveX Project"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Title + Stack + Button */}
        <div className="flex flex-row md:items-center md:justify-between gap-6 mt-4 md:mt-8">
          {/* Left Side */}
          <div className="flex flex-col gap-2 md:gap-4">
            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-semibold text-[#3B2A57]">
              GrooveX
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
            <a
              href="https://www.figma.com/proto/fuVVaoIsq8Z5P0EKl1dybe/GrooveX?node-id=0-1&t=5bjCEKP5zdio8Qvw-1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#5A467D] hover:bg-[#3B2A57] text-white px-3 md:px-4 py-2 md:py-2.5 text-xs md:text-sm rounded-xl transition-all"
            >
              View Prototype
              <ExternalLink className="w-4 h-4 md:w-[18px] md:h-[18px]" />
            </a>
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
            What if finding the perfect song took seconds instead of endless
            scrolling?
          </p>
          <p className="text-[#7A659F] leading-6.5 md:leading-8 text-sm text-justify md:text-base">
            GrooveX is a music recommendation prototype designed to simplify how
            users discover songs by focusing on mood, genre, and language.
            Unlike traditional music platforms that overwhelm users with endless
            playlists and complex navigation, GrooveX takes a more intuitive,
            user-centered approach by allowing users to quickly select how they
            feel and receive relevant song suggestions without unnecessary
            steps.
          </p>
          <p className="text-[#7A659F] leading-6.5 md:leading-8 text-sm text-justify md:text-base">
            The concept draws inspiration from apps like Shazam, which
            seamlessly identify songs and redirect users to platforms like
            Spotify or Apple Music for playback; similarly, GrooveX enhances
            this experience by first suggesting songs based on user-defined
            factors such as mood and preferences, and then directing users to
            their preferred streaming platform to listen. The idea was built
            around the insight that music choices are often driven by emotion
            rather than search intent, so the experience was designed to feel
            natural, fast, and personal.
          </p>
          <p className="text-[#7A659F] leading-6.5 md:leading-8 text-sm text-justify md:text-base">
            Using Figma, I created a clean and modern interface with a focus on
            minimal design, smooth navigation, and visually engaging mood-based
            interactions. The layout emphasizes clarity and ease of use,
            ensuring that even first-time users can navigate effortlessly. One
            of the main challenges was balancing multiple recommendation factors
            while keeping the interface uncluttered, which helped me understand
            the importance of prioritization and simplicity in design. This
            project strengthened my ability to think from a user's perspective,
            design meaningful interactions, and create experiences that reduce
            decision fatigue while enhancing usability.
          </p>
        </div>
      </div>
    </section>
  );
}
