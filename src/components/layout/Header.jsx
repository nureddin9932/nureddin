import "./Header.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import LanguageSwitcher from "../common/LanguageSwitcher";

export default function Header() {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("intro");

  const handleScroll = (id) => {
    setActiveId(id);
    setOpen(false);

    if (location.pathname !== "/") {
      navigate({ pathname: "/", hash: `#${id}` });
      return;
    }

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) return;

    const id = location.hash.slice(1);

    window.setTimeout(() => {
      setActiveId(id);
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 0);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => {
      const header = document.querySelector(".Header");
      if (!header) return;
      if (window.scrollY > 20) header.classList.add("is-scrolled");
      else header.classList.remove("is-scrolled");
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { id: "intro", label: t("header.intro"), icon: "bi-house" },
    { id: "about", label: t("header.about"), icon: "bi-person" },
    { id: "skills", label: t("header.skills"), icon: "bi-lightning-charge" },
    { id: "experience", label: t("header.experience"), icon: "bi-briefcase" },
    { id: "education", label: t("header.education"), icon: "bi-mortarboard" },
    { id: "projects", label: t("header.projects"), icon: "bi-code-slash" },
    { id: "languages", label: t("header.languages"), icon: "bi-translate" },
    { id: "contact", label: t("header.contact"), icon: "bi-envelope" },
  ];

  return (
    <header className="Header">
      <div className="Header__inner">
        {/* LEFT – BRAND */}
        <button
          className="Header__brand"
          onClick={() => handleScroll("intro")}
        >
          {t("header.brand")}
        </button>

        {/* CENTER – NAV */}
        <nav className="Header__nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`Header__link ${
                activeId === item.id ? "is-active" : ""
              }`}
              onClick={() => handleScroll(item.id)}
            >
              <i className={`bi ${item.icon}`} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* RIGHT – LANGUAGE + MENU */}
        <div className="Header__actions">
          <LanguageSwitcher />
          <button
            className="Header__menuBtn"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <i className="bi bi-list" />
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="MobileMenu">
          <div className="MobileMenu__top">
            <span className="MobileMenu__name">{t("header.brand")}</span>
            <button onClick={() => setOpen(false)}>
              <i className="bi bi-x-lg" />
            </button>
          </div>

          <div className="MobileMenu__links">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleScroll(item.id)}
              >
                <i className={`bi ${item.icon}`} />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
