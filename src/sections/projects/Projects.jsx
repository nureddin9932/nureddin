import "./Projects.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ProjectsPreview from "./ProjectsPreview";

export default function Projects() {
  const navigate = useNavigate();
  const location = useLocation();
  const { i18n } = useTranslation();

  const lang = i18n.language.startsWith("ar") ? "ar" : "en";
  const isProjectsPage = location.pathname === "/projects";

  return (
    <section className="Projects" id="projects">
      <div className="Projects__head">
        <h2 className="Projects__sectionTitle">
          {lang === "ar" ? "مشاريعي" : "Projects"}
        </h2>
      </div>

      <ProjectsPreview />

      {!isProjectsPage && (
        <div className="Projects__footer">
          <button
            className="Projects__more"
            type="button"
            onClick={() => navigate("/projects")}
          >
            {lang === "ar" ? "عرض جميع المشاريع" : "View all projects"}
          </button>
        </div>
      )}
    </section>
  );
}
