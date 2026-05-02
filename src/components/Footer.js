import React from "react";
import "./footer.css";
import { useI18n } from "../i18n";

const Footer = () => {
  const year = new Date().getFullYear();
  const { t } = useI18n();

  return (
    <footer className="site-footer">
      <div className="footer-inner container">
        <div className="footer-brand">
          <h3 className="brand-name">MEZ MEZ VISION</h3>
          <p className="brand-tag">{t("header.tagline")}</p>
        </div>

        <nav className="footer-links" aria-label={t("footer.quickLinks")}>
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

        <div className="footer-contact">
          <p className="contact-line">
            {t("footer.emailLabel")}:{" "}
            <a href="mailto:mezdarikhalil0@gmail.com">
              mezdarikhalil0@gmail.com
            </a>
          </p>
          <p className="contact-line">
            {t("footer.phoneLabel")}:{" "}
            <a href="tel:+21650796953"> +216 50796953</a>
          </p>
        </div>

        <div className="footer-social">
          <div className="social-icons" aria-hidden="false">
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a
              href="https://facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <i className="fab fa-facebook-f"></i>
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <i className="fab fa-linkedin-in"></i>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <small>
            © {year} Khalil Mezdari. {t("footer.copyright")}
          </small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
