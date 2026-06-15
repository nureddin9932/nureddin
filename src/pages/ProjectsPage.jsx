import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Projects from "../sections/projects/Projects";
import "./Home.css";

export default function ProjectsPage() {
  return (
    <div className="Home">
      <Header />
      <main className="Home__main">
        <Projects />
      </main>
      <Footer />
    </div>
  );
}
