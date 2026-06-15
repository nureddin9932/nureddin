import "./Intro.css";
import { useTranslation } from "react-i18next";
import { content } from "../../data/content";
import profileImg from "../../assets/nureddin.png"; // 👈 مكان الصورة

export default function Intro() {
  const { i18n } = useTranslation();
  const lang = i18n.language.startsWith("ar") ? "ar" : "en";
  const data = content[lang].intro;

  return (
    <section className="Intro" id="intro">
      <div className="Intro__inner">
        {/* الصورة */}
        <div className="Intro__image">
          <div className="Intro__imageBg" />
          <img src={profileImg} alt={data.name} />
        </div>

        {/* النص */}
        <div className="Intro__content">
          <h1 className="Intro__name">{data.name}</h1>
          <h2 className="Intro__title">{data.title}</h2>
          <p className="Intro__subtitle">{data.subtitle}</p>

          <div className="Intro__social">
            <a href={data.social.github} target="_blank"><i className="bi bi-github" /></a>
            <a href={data.social.linkedin} target="_blank"><i className="bi bi-linkedin" /></a>
            <a href={data.social.instagram} target="_blank"><i className="bi bi-instagram" /></a>
            <a href={data.social.facebook} target="_blank"><i className="bi bi-facebook" /></a>
            <a href={data.social.whatsapp} target="_blank"><i className="bi bi-whatsapp" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
