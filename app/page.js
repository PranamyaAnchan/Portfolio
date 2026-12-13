'use client'
import Navbar     from './components/Navbar'
import Home       from './components/home'
// import Services   from './components/services'
import About      from './components/About'
import Skills     from './components/skills'
import Experience from './components/experience'
import Projects   from './components/projects'
import Creative   from './components/creatives'
import CaseStudy  from './components/casestudy'
import Education  from './components/Education'
import Contact    from './components/contact'
import Footer     from './components/Footer'
import ScrollReveal from './components/ScrollReveal'

export default function Page() {
  return (
    <>
      <Navbar />
      <ScrollReveal />
      <main>
        <Home />
        {/* <Services /> */}
        <About />
        <Projects />
        <Creative />
        <CaseStudy />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}