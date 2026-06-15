import "./Skills.css";
import { useTranslation } from "react-i18next";
import { content } from "../../data/content";
import { useEffect, useRef, useState } from "react";

export default function Skills() {
  const { i18n } = useTranslation();
  const lang = i18n.language.startsWith("ar") ? "ar" : "en";
  const data = content[lang].skills;

  const sectionRef = useRef(null);
  const [activeBox, setActiveBox] = useState(null);
  const [activeSkill, setActiveSkill] = useState(null);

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
    <section className="Skills" id="skills" ref={sectionRef}>
      <h2 className="Skills__sectionTitle">{data.title}</h2>

      <div className="Skills__grid">
        {data.boxes.map((box, index) => (
          <div
            key={box.title}
            className={`Skills__box ${
              activeBox === index ? "is-active" : ""
            }`}
            style={{ animationDelay: `${index * 0.15}s` }}
            onClick={() => setActiveBox(index)}
          >
            <h3 className="Skills__boxTitle">
              <i className={`bi ${box.icon}`} />
              <span>{box.title}</span>
            </h3>

            <div className="Skills__items">
              {box.items.map((item) =>
                typeof item === "string" ? (
                  <span
                    key={item}
                    className={`Skills__tag ${
                      activeSkill === item ? "is-active" : ""
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveSkill(item);
                    }}
                  >
                    {item}
                  </span>
                ) : (
                  <div key={item.name} className="Skills__progress">
                    <div className="Skills__progressLabel">
                 <span className="skill-name">{item.name}</span>
               <span className="skill-level">{item.level}%</span>
            </div>
                    <div className="Skills__bar">
                      <div
                        className="Skills__barFill"
                        style={{ width: `${item.level}%` }}
                      />
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
