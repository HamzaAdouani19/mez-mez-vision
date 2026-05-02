import React, { useState } from 'react';

const Header = () => {
  const [isNavActive, setIsNavActive] = useState(false);

  const toggleNav = () => {
    setIsNavActive(!isNavActive);
  };

  return (
    <header>
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <h1>MEZ MEZ VISION</h1>
            <p>Visual storytelling with authenticity</p>
          </div>
          <div className="mobile-menu" onClick={toggleNav}>
            <i className="fas fa-bars"></i>
          </div>
          <nav className={isNavActive ? 'active' : ''}>
            <ul>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#process">Process</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;