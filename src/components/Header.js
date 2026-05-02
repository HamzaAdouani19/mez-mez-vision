import React, { useState } from "react";
import { useI18n } from "../i18n";

const Header = () => {
  const [isNavActive, setIsNavActive] = useState(false);
  const { language, setLanguage, t } = useI18n();

  const toggleNav = () => {
    setIsNavActive(!isNavActive);
  };

  const switchLanguage = () => {
    setLanguage(language === "en" ? "fr" : "en");
    setIsNavActive(false);
  };

  return (
    <header>
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <h1>{t("header.brand")}</h1>
            <p>{t("header.tagline")}</p>
          </div>
          <div className="header-actions">
            <div
              className="language-switcher"
              aria-label={t("header.languageLabel")}
            >
              <button
                type="button"
                className={language === "en" ? "is-active" : ""}
                onClick={switchLanguage}
              >
                EN
              </button>
              <button
                type="button"
                className={language === "fr" ? "is-active" : ""}
                onClick={switchLanguage}
              >
                FR
              </button>
            </div>
            <div
              className="mobile-menu"
              onClick={toggleNav}
              aria-label={t("header.toggleNav")}
            >
              <i className="fas fa-bars"></i>
            </div>
          </div>
          <nav className={isNavActive ? "active" : ""}>
            <ul>
              <li>
                <a href="#gallery">{t("header.nav.gallery")}</a>
              </li>
              <li>
                <a href="#about">{t("header.nav.about")}</a>
              </li>
              <li>
                <a href="#process">{t("header.nav.process")}</a>
              </li>
              <li>
                <a href="#contact">{t("header.nav.contact")}</a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
