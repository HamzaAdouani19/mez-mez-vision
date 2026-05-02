import React from "react";
import { useI18n } from "../i18n";

const About = () => {
  const { t } = useI18n();

  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2>{t("about.title")}</h2>
            <p>{t("about.description")}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
