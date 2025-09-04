// src/components/ResponsiveLayout/DesktopLayout.jsx
import React from 'react';
import './ResponsiveLayout.css';

const DesktopLayout = () => {
  return (
    <div className="desktop-layout">
      <header className="navbar desktop-navbar">
        <h1>MySite</h1>
        <nav>
          <ul className="nav-links">
            <li>Home</li>
            <li>Features</li>
            <li>Contact</li>
          </ul>
        </nav>
      </header>

      <div className="main-area">
        <aside className="sidebar">
          <ul>
            <li>Sidebar Item 1</li>
            <li>Sidebar Item 2</li>
          </ul>
        </aside>

        <main className="content">
          <h2>Welcome to the Desktop Layout</h2>
          <p>This is the content area displayed in desktop view.</p>
        </main>
      </div>
    </div>
  );
};

export default DesktopLayout;
