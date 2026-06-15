import "./ProjectDetails.css";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useMemo } from "react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import { projects } from "../../data/projects";

export default function ProjectDetails() {
  const { id } = useParams();
  const { i18n } = useTranslation();
  const lang = i18n.language.startsWith("ar") ? "ar" : "en";
  const list = projects[lang];

  const project = useMemo(() => list.find((p) => p.id === id), [id, list]);
  const otherProjects = useMemo(
    () => list.filter((p) => p.id !== id).slice(0, 3),
    [id, list]
  );

  const labels = {
    back: lang === "ar" ? "العودة إلى المشاريع" : "Back to Projects",
    notFound: lang === "ar" ? "المشروع غير موجود." : "Project not found.",
    overview: lang === "ar" ? "نبذة عن المشروع" : "Project Overview",
    stack: lang === "ar" ? "التقنيات المستخدمة" : "Tech Stack",
    other: lang === "ar" ? "مشاريع أخرى" : "Other Projects",
    live: lang === "ar" ? "المعاينة المباشرة" : "Live Demo",
  };

  if (!project) {
    return (
      <div className="ProjectDetailsPage">
        <Header />
        <main className="ProjectDetails">
          <div className="ProjectDetails__container">
            <p className="ProjectDetails__notFound">{labels.notFound}</p>
            <Link to="/projects" className="ProjectDetails__back">
              {labels.back}
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="ProjectDetailsPage">
      <Header />

      <main className="ProjectDetails">
        <div className="ProjectDetails__container">
          <Link to="/projects" className="ProjectDetails__back">
            {labels.back}
          </Link>

          <section className="ProjectDetails__intro">
            <div className="ProjectDetails__copy">
              <p className="ProjectDetails__eyebrow">{labels.overview}</p>
              <h1 className="ProjectDetails__title">{project.title}</h1>
              <p className="ProjectDetails__desc">{project.description}</p>

              <div className="ProjectDetails__links">
                {project.repo && (
                  <a
                    className="ProjectDetails__linkBtn"
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                )}

                {project.live && (
                  <a
                    className="ProjectDetails__linkBtn secondary"
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {labels.live}
                  </a>
                )}
              </div>
            </div>

            <div className="ProjectDetails__hero">
              <img src={project.image} alt={project.title} />
            </div>
          </section>

          <section className="ProjectDetails__panel">
            <h2 className="ProjectDetails__subtitle">{labels.stack}</h2>
            <div className="ProjectDetails__tech">
              {project.tech.map((tech) => (
                <span className="ProjectDetails__badge" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <section className="ProjectDetails__related">
            <h2 className="ProjectDetails__subtitle">{labels.other}</h2>

            <div className="ProjectDetails__grid">
              {otherProjects.map((p) => (
                <Link
                  key={p.id}
                  to={`/projects/${p.id}`}
                  className="ProjectDetails__card"
                >
                  <div className="ProjectDetails__cardImage">
                    <img src={p.image} alt={p.title} loading="lazy" />
                  </div>
                  <div className="ProjectDetails__cardBody">
                    <div className="ProjectDetails__cardTitle">{p.title}</div>
                    <div className="ProjectDetails__cardText">{p.short}</div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
