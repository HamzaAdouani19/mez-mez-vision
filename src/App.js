import React, { useState } from "react";
import Header from "./components/Header";
import Gallery from "./components/Gallery";
import About from "./components/About";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./styles/App.css";
import HeroCarousel from "./components/HeroCarousel";
import { I18nProvider, useI18n } from "./i18n";

function AppContent() {
  const [activeModal, setActiveModal] = useState(null);
  const { t } = useI18n();

  const openModal = (mediaId) => {
    setActiveModal(mediaId);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  return (
    <div className="App">
      <Header />
      <HeroCarousel />
      <About />
      <Gallery openModal={openModal} />
      <Process />
      <Contact />
      <Footer />

      {/* Modal */}
      {activeModal && (
        <div className="modal" onClick={closeModal}>
          <span className="close-modal" onClick={closeModal}>
            &times;
          </span>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-placeholder">
              <h3>
                {t("modal.titlePrefix")} {activeModal}
              </h3>
              <p>{t("modal.description")}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <I18nProvider>
      <AppContent />
    </I18nProvider>
  );
}

export default App;
