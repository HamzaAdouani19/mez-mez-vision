// src/components/ImageCarousel.js
import React, { useState, useEffect, useRef } from "react";

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const intervalRef = useRef(null);

  // Replace these URLs with your own images placed in public/images
  // When using Create React App, files in `public/` are served from the site root
  const slides = [
    {
      id: 1,
      image: "/images/IMG_3789.JPG",
      title: "Capturing feelings",
      description: "Where light meets shadow",
    },
    {
      id: 2,
      image: "/images/IMG_3788.JPG",
      title: "Video Editing",
      description: "A good edit turns a sentence into a statement",
    },

    {
      id: 3,
      image: "/images/IMG_3790.JPG",
      title: "Writing concepts",
      description: "Crafting scripts with a genuine voice",
    },
    {
      id: 4,
      image: "/images/IMG_3791.JPG",
      title: "Viral Artistry",
      description: "Commercial Storytelling with a Viral Heart",
    },
  ];

  // Défilement automatique
  useEffect(() => {
    if (isAutoPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 4000); // Change toutes les 4 secondes
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isAutoPlaying, slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    // Redémarre l'auto-play après un clic manuel
    setIsAutoPlaying(true);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlaying(true);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlaying(true);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  return (
    <section className="image-carousel">
      <div className="carousel-container">
        {/* Slides */}
        <div className="slides-wrapper">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`slide ${index === currentSlide ? "active" : ""} ${
                index === currentSlide - 1 ? "prev" : ""
              } ${index === currentSlide + 1 ? "next" : ""}`}
            >
              <div className="slide-image">
                <img src={slide.image} alt={slide.title} loading="lazy" />
                {/* Overlay pour le texte */}
                <div className="image-overlay"></div>
              </div>

              {/* Contenu texte */}
              <div className="slide-content">
                <div className="slide-text">
                  <h2>{slide.title}</h2>
                  <p>{slide.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contrôles de navigation */}
        <button
          className="carousel-btn prev-btn"
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          <i className="fas fa-chevron-left" aria-hidden="true"></i>
        </button>

        <button
          className="carousel-btn next-btn"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <i className="fas fa-chevron-right" aria-hidden="true"></i>
        </button>

        {/* Indicateurs */}
        <div className="carousel-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentSlide ? "active" : ""}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Contrôle auto-play */}
        <button
          className="autoplay-btn"
          onClick={toggleAutoPlay}
          aria-pressed={isAutoPlaying}
          aria-label={isAutoPlaying ? "Pause autoplay" : "Start autoplay"}
        >
          <i
            className={`fas ${isAutoPlaying ? "fa-pause" : "fa-play"}`}
            aria-hidden="true"
          ></i>
        </button>

        {/* Compteur */}
        <div className="slide-counter">
          <span className="current">{currentSlide + 1}</span>
          <span className="separator">/</span>
          <span className="total">{slides.length}</span>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
