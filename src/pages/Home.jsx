import "./Home.css";

import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

import Intro from "../sections/intro/Intro";
import About from "../sections/about/About";
import Skills from "../sections/skills/Skills";
import Experience from "../sections/experience/Experience";
import Education from "../sections/education/Education";
import Projects from "../sections/projects/Projects";
import Languages from "../sections/languages/Languages";
import Contact from "../sections/contact/Contact";

export default function Home() {
  return (
    <div className="Home">
      <Header />

      <main className="Home__main">
        <Intro />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Projects />
        <Languages />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
