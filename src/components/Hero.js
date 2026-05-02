// components/Hero.js
import React, { useRef, useState } from 'react';

const Hero = () => {
  const videoRef = useRef(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  const handleVideoLoad = () => {
    setIsVideoLoaded(true);
  };

  return (
    <section className="hero">
      {/* Vidéo de fond avec effet publicitaire */}
      <div className="hero-video-container">
        <video
          ref={videoRef}
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          onLoadedData={handleVideoLoad}
          poster="/api/placeholder/1920/1080" // Remplace par ton image de placeholder
        >
          {/* Remplace cette source par ta vidéo réelle */}
          <source src="/videos/hero-showreel.mp4" type="video/mp4" />
          <source src="/videos/hero-showreel.webm" type="video/webm" />
          Ton navigateur ne supporte pas la vidéo HTML5.
        </video>
        
        {/* Overlay sombre pour améliorer la lisibilité */}
        <div className="video-overlay"></div>
        
        {/* Loader pendant le chargement */}
        {!isVideoLoaded && (
          <div className="video-loader">
            <div className="loader-spinner"></div>
            <p>Loading...</p>
          </div>
        )}
      </div>

      {/* Contenu texte superposé */}
      <div className="hero-content">
        <div className="container">
          <div className="hero-text">
            <h2>Visual Storytelling in Silence</h2>
            <p>Capturing moments that speak louder than words through lens and motion</p>
            
            {/* Bouton play/pause pour la vidéo */}
            <div className="hero-controls">
              <button 
                className="play-pause-btn"
                onClick={() => {
                  if (videoRef.current.paused) {
                    videoRef.current.play();
                  } else {
                    videoRef.current.pause();
                  }
                }}
              >
                <i className="fas fa-pause"></i>
              </button>
              
              <button className="sound-btn">
                <i className="fas fa-volume-mute"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
};

export default Hero;