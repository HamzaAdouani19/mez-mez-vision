import React, { useState } from "react";
import { useI18n } from "../i18n";

const Contact = () => {
  const { t } = useI18n();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    alert(t("contact.thankYou"));
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-content">
          <div className="contact-info">
            <h2>{t("contact.title")}</h2>
            <p>{t("contact.intro")}</p>
            <div className="contact-details">
              <p>
                <i className="fas fa-envelope"></i> mezdarikhalil0@gmail.com
              </p>
              <p>
                <i className="fas fa-phone"></i> +216 50796953
              </p>
              <p>
                <i className="fas fa-map-marker-alt"></i> {t("contact.based")}
              </p>
            </div>
          </div>
          <div className="contact-form">
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder={t("contact.name")}
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder={t("contact.email")}
                value={formData.email}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                placeholder={t("contact.message")}
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <button type="submit">{t("contact.button")}</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
