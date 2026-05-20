import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";

const tag = [
  {
    tags: [
      "EVoting System",
      "Web Development",
      "FullStack Development",
      "Blockchain",
    ],
  },
];

const tech = [
  { name: "React", icon: "/tech/react.png" },
  { name: "SQLite", icon: "/tech/sqlite.png" },
  { name: "Python", icon: "/tech/python.png" },
  { name: "OpenCV", icon: "/tech/opencv.png" },
];

export default function Voting() {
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
            src="/projects/voting.png"
            alt="EVoting"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Title + Stack + Button */}
        <div className="flex flex-row md:items-center md:justify-between gap-6 mt-4 md:mt-8">
          {/* Left Side */}
          <div className="flex flex-col gap-2 md:gap-4">
            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-semibold text-[#3B2A57]">
              Blockchain based Voting System using Facial recognition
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
            What if voting could be both secure and truly trustworthy—without
            relying on manual verification?
          </p>
          <p className="text-[#7A659F] leading-6.5 md:leading-8 text-sm text-justify md:text-base">
            This project explores a blockchain-based e-voting system integrated
            with facial recognition to address critical challenges such as
            identity fraud, duplicate voting, and lack of transparency in
            traditional voting processes. The system is designed with a clear
            and secure flow: users first register and capture their facial data,
            which is then verified during login to ensure authenticity before
            allowing them to cast a vote. Once a vote is submitted, it is
            recorded on the blockchain, ensuring immutability and preventing any
            form of tampering or duplication. By combining biometric
            verification with decentralized technology, the platform strengthens
            both voter identity validation and data integrity.
          </p>
          <p className="text-[#7A659F] leading-6.5 md:leading-8 text-sm text-justify md:text-base">
            Built using React for the frontend, Flask for the backend, SQLite
            for data storage, and blockchain tools like Ganache and Hardhat, the
            system also integrates facial recognition using OpenCV and the
            face_recognition library to accurately identify users.
          </p>
          <p className="text-[#7A659F] leading-6.5 md:leading-8 text-sm text-justify md:text-base">
            One of the key challenges was ensuring reliable face verification
            while maintaining system performance, along with handling issues
            like duplicate entries and secure transaction recording on the
            blockchain. Despite these challenges, the system successfully
            demonstrates a streamlined and secure voting process where each user
            can vote only once, and every vote is transparently recorded. This
            project highlights how technology can be leveraged to build trust in
            critical systems, and helped me gain deeper insight into combining
            security, usability, and real-world problem solving in application
            design.
          </p>
        </div>
      </div>
    </section>
  );
}
