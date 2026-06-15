import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const toggleLang = () => {
    const newLang = i18n.language.startsWith("ar") ? "en" : "ar";
    i18n.changeLanguage(newLang);
    localStorage.setItem("lang", newLang);
    document.documentElement.lang = newLang;
    document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr";
  };

  return (
    <>
      <button className="LangBtn" type="button" onClick={toggleLang}>
        <i className="bi bi-translate" aria-hidden="true" />
        {i18n.language.startsWith("ar") ? "EN" : "AR"}
      </button>

      <style>{`
        .LangBtn{
          height: 44px;
          padding: 0 14px;
          border-radius: 14px;
          border: 1px solid rgba(0,191,196,.35);
          background: rgba(255,255,255,.55);
          color: #0f172a;
          font-weight: 800;
          font-size: .95rem;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: transform .2s ease, background .2s ease;
        }
        .LangBtn i{
          color: #00bfc4;
          font-size: 1.05rem;
        }
        .LangBtn:hover{
          transform: translateY(-1px);
          background: rgba(255,255,255,.78);
        }
      `}</style>
    </>
  );
}
