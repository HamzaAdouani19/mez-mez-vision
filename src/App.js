import React, { useState } from "react";
import Header from "./components/Header";
import Gallery from "./components/Gallery";
import About from "./components/About";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./styles/App.css";
import HeroCarousel from "./components/HeroCarousel";

function App() {
  const [activeModal, setActiveModal] = useState(null);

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
              <h3>Your {activeModal}</h3>
              <p>
                In a real implementation, this would display your actual photo
                or video.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
