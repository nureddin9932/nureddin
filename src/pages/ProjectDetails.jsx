import "./ProjectDetails.css";
import { Link, useParams } from "react-router-dom";
import { projects } from "../../data/projects";
import { useTranslation } from "react-i18next";
import { useMemo } from "react";

export default function ProjectDetails() {
  const { id } = useParams();
  const { i18n, t } = useTranslation();
  const lang = i18n.language.startsWith("ar") ? "ar" : "en";

  const list = projects[lang];

  const project = useMemo(
    () => list.find((p) => p.id === id),
    [id, list]
  );

  if (!project) {
    return <p>{t("projects.notFound", "Project not found")}</p>;
  }

  const otherProjects = list.filter((p) => p.id !== project.id);

  return (
    <div className="ProjectDetails">
      <div className="ProjectDetails__container">
        <Link to="/projects" className="ProjectDetails__back">
          ← {t("projects.back", "Back to Projects")}
        </Link>

        <h1>{project.title}</h1>
        <p>{project.description}</p>

        <div className="ProjectDetails__tech">
          {project.tech.map((t) => (
            <span key={t} className="ProjectDetails__badge">
              {t}
            </span>
          ))}
        </div>

        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          className="ProjectDetails__repo"
        >
          GitHub
        </a>

        <h2>{t("projects.other", "Other Projects")}</h2>

        <div className="ProjectDetails__grid">
          {otherProjects.map((p) => (
            <Link
              key={p.id}
              to={`/projects/${p.id}`}
              className="ProjectDetails__card"
            >
              <strong>{p.title}</strong>
              <p>{p.short}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
