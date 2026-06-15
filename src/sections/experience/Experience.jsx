import "./Experience.css";
import { useTranslation } from "react-i18next";
import { content } from "../../data/content";
import { useEffect, useRef } from "react";

export default function Experience() {
  const { i18n } = useTranslation();
  const lang = i18n.language.startsWith("ar") ? "ar" : "en";
  const data = content[lang].experience;

  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in-view");
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
  }, []);

  return (
    <section
      className="Experience"
      ref={sectionRef}
      id="experience"
      data-lang={lang}
    >
      <h2 className="Experience__title">{data.title}</h2>

      <div className="Experience__container">
        {data.items.map((item, index) => (
          <article className="Experience__card" key={index}>
            <div className="Experience__icon">
              <i className="bi bi-briefcase" />
            </div>

            <div className="Experience__content">
              <h3 className="Experience__role">{item.role}</h3>

              <div className="Experience__meta">
                <span className="Experience__company">{item.company}</span>
                <span className="Experience__period">
                  <i className="bi bi-calendar3" />
                  {item.period}
                </span>
              </div>

              <p className="Experience__desc">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
