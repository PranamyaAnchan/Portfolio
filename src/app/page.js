import Navbar from "./components/navbar";

import About from "./components/home";
import Skills from "./components/skills";
import Projects from "./components/projects";
import Experience from "./components/experience";
import Contact from "./components/contact";
import Footer from "./components/footer";
// import CaseStudy from "./components/casestudy";

export default function Home() {
  return (
    <main className="bg-[#F7F4FA] min-h-screen">
      <Navbar />

      <section id="home"><About /></section>

      <Divider />

      <section id="skills"><Skills /></section>

      <Divider />

      <section id="projects"><Projects /></section>

      <Divider />

      {/* <section id="case study"><CaseStudy /></section>

      <Divider /> */}
      
      <section id="experience"><Experience /></section>

      <Divider />

      <section id="contact"><Contact /></section>

      <Footer />
    </main>
  );
}

function Divider() {
  return (
    <div className="w-[70%] mx-auto border-t-2 border-dashed border-[#CCBBDB] my-10 sm:my-16"></div>
  );
}