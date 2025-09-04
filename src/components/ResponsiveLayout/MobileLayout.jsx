// src/components/ResponsiveLayout/MobileLayout.jsx
import React, { useState } from 'react';
import './ResponsiveLayout.css';

const MobileLayout = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="mobile-layout">
      <header className="navbar mobile-navbar">
        <h1>MySite</h1>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
      </header>

      {menuOpen && (
        <nav className="mobile-menu">
          <ul>
            <li>Home</li>
            <li>Features</li>
            <li>Contact</li>
          </ul>
        </nav>
      )}

      <main className="content">
        <h2>Welcome to the Mobile Layout</h2>
        <p>This is the content area displayed in mobile view.</p>
      </main>
    </div>
  );
};

export default MobileLayout;
