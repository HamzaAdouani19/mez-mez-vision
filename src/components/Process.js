import React from "react";
import { useI18n } from "../i18n";

const Process = () => {
  const { t } = useI18n();
  const processSteps = [
    {
      icon: "fas fa-lightbulb",
      title: t("process.steps.0.title"),
      description: t("process.steps.0.description"),
    },
    {
      icon: "fas fa-camera",
      title: t("process.steps.1.title"),
      description: t("process.steps.1.description"),
    },
    {
      icon: "fas fa-edit",
      title: t("process.steps.2.title"),
      description: t("process.steps.2.description"),
    },
    {
      icon: "fas fa-eye",
      title: t("process.steps.3.title"),
      description: t("process.steps.3.description"),
    },
  ];

  return (
    <section className="process" id="process">
      <div className="container">
        <h2 className="section-title">{t("process.title")}</h2>
        <div className="process-steps">
          {processSteps.map((step, index) => (
            <div key={index} className="process-step">
              <i className={step.icon}></i>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
