import "./Education.css";
import { useTranslation } from "react-i18next";
import { content } from "../../data/content";

export default function Education() {
  const { i18n } = useTranslation();
  const lang = i18n.language.startsWith("ar") ? "ar" : "en";
  const data = content[lang].education;

  return (
    <section
      className="Education"
      id="education"
      data-lang={lang}
    >
      <h2 className="Education__title">{data.title}</h2>

      <div className="Education__container">
        {data.items.map((item, index) => (
          <article className="Education__card" key={index}>
            <div className="Education__icon">
              <i className="bi bi-mortarboard-fill" />
            </div>

            <div className="Education__content">
              <h3 className="Education__degree">{item.degree}</h3>

              <div className="Education__meta">
                <span className="Education__institution">
                  {item.institution}
                </span>
                <span className="Education__period">
                  <i className="bi bi-calendar3" />
                  {item.period}
                </span>
              </div>

              <p className="Education__desc">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
