import "./About.css";
import { useTranslation } from "react-i18next";
import { content } from "../../data/content";

export default function About() {
  const { i18n } = useTranslation();
  const lang = i18n.language.startsWith("ar") ? "ar" : "en";
  const data = content[lang].about;
  const isRTL = lang === "ar";

  const icons = [
    "bi-filetype-py",
    "bi-braces",
    "bi-layers",
    "bi-filetype-php",
    "bi-filetype-js",
    "bi-database",
    "bi-cloud",
    "bi-cpu",
    "bi-hdd-network",
  ];

  return (
    <section className="About" id="about">
      {/* عنوان القسم */}
      <h2 className="About__sectionTitle">{data.title}</h2>

      <div className={`About__layout ${isRTL ? "rtl" : "ltr"}`}>
        {/* النص */}
        <div className="About__content">
          <p className="About__text">{data.text}</p>
        </div>

        {/* الأيقونات */}
        <div className="About__icons" aria-hidden="true">
          {icons.map((icon, i) => (
            <i
              key={icon}
              className={`bi ${icon}`}
              style={{ animationDelay: `${i * 0.12}s` }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
