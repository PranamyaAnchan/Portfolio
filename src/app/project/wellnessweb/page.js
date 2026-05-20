import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";

const tag = [
  {
    tags: [
      "Awareness Platform",
      "Web Development",
      "Frontend Development",
      "Mental Health",
    ],
  },
];

const tech = [
  { name: "HTML", icon: "/tech/html.png" },
  { name: "CSS", icon: "/tech/css.png" },
  { name: "JavaScript", icon: "/tech/js.png" },
];

export default function WellnessWeb() {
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
            src="/projects/wellnessweb.png"
            alt="Wellness Web"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Title + Stack + Button */}
        <div className="flex flex-row md:items-center md:justify-between gap-6 mt-4 md:mt-8">
          {/* Left Side */}
          <div className="flex flex-col gap-2 md:gap-4">
            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-semibold text-[#3B2A57]">
              Wellness Web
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
            In a generation that talks more openly about mental health, what
            about those who still struggle in silence?
          </p>
          <p className="text-[#7A659F] leading-6.5 md:leading-8 text-sm text-justify md:text-base">
            Wellness Web is a mental health-focused website designed to create a
            calm, accessible space for users seeking guidance, awareness, and
            support. Built with both blog and podcast sections, the platform
            provides users with multiple ways to engage with content based on
            their comfort—whether they prefer reading or listening.
          </p>
          <p className="text-[#7A659F] leading-6.5 md:leading-8 text-sm text-justify md:text-base">
            The idea stemmed from observing how Gen Z actively acknowledges
            mental wellness, while many individuals still hesitate to express
            their struggles, creating a need for a safe and approachable
            resource.
          </p>
          <p className="text-[#7A659F] leading-6.5 md:leading-8 text-sm text-justify md:text-base">
            Designed using HTML, CSS, and JavaScript, the interface follows a
            minimal and soothing aesthetic, using pastel lavender tones to evoke
            a sense of calm and emotional comfort. The layout prioritizes
            simplicity and clarity, ensuring users can navigate effortlessly
            without feeling overwhelmed, which is especially important for
            sensitive topics like mental health. By combining meaningful content
            with a user-friendly design, Wellness Web aims to make mental health
            resources more approachable, while reinforcing the importance of
            awareness, self-care, and accessibility. This project helped me
            understand how design can go beyond visuals and play a role in
            creating safe, supportive digital experiences.
          </p>
        </div>
      </div>
    </section>
  );
}
