import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { projects } from "../../data/projects";
import "./Projects.css";

export default function ProjectsPreview({ limit }) {
  const { i18n } = useTranslation();
  const lang = i18n.language.startsWith("ar") ? "ar" : "en";

  const list = limit ? projects[lang].slice(0, limit) : projects[lang];

  return (
    <div className="Projects__grid">
      {list.map((p) => (
        <Link key={p.id} to={`/projects/${p.id}`} className="Projects__card">
          <div className="Projects__thumb">
            <img src={p.image} alt={p.title} loading="lazy" />
          </div>
          <div className="Projects__body">
            <h3 className="Projects__title">{p.title}</h3>
            <p className="Projects__text">{p.short}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
