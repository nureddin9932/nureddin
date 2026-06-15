import "./Languages.css";
import { useTranslation } from "react-i18next";
import { content } from "../../data/content";

export default function Languages() {
  const { i18n } = useTranslation();
  const lang = i18n.language.startsWith("ar") ? "ar" : "en";

  const data = content[lang].languages;

  return (
    <section className="Languages" id="languages">
      <div className="Languages__inner">
        <h2 className="Languages__title">{data.title}</h2>

        <div className="Languages__grid">
          {data.items.map((item, index) => (
            <div key={index} className="Languages__card">
              <div className="Languages__name">{item.name}</div>
              <div className="Languages__level">{item.level}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
