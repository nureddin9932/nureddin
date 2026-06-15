import "./Contact.css";
import { useTranslation } from "react-i18next";
import { content } from "../../data/content";

export default function Contact() {
  const { i18n } = useTranslation();
  const lang = i18n.language.startsWith("ar") ? "ar" : "en";
  const t = content[lang].contact;

  return (
    <section className="Section Contact" id="contact">
      <h2 className="Section__title">{t.title}</h2>

      <form
        className="Contact__form"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          className="Contact__input"
          placeholder={t.name}
        />

        <input
          className="Contact__input"
          placeholder={t.email}
        />

        <textarea
          className="Contact__input"
          rows="5"
          placeholder={t.message}
        />

        <button className="Contact__btn" type="submit">
          {t.send}
        </button>
      </form>
    </section>
  );
}
