import React from 'react';
import './ResponsiveLayout.css';

const Navbar = ({ isMobile, toggleMenu }) => (
  <nav className="navbar">
    <h1>Logo</h1>
    {isMobile && <button onClick={toggleMenu}>≡</button>}
  </nav>
);

const Sidebar = ({ isMobile, show }) => (
  <aside className="sidebar" style={{ display: isMobile && !show ? 'none' : 'block' }}>
    <ul>
      <li>Home</li>
      <li>Features</li>
      <li>Contact</li>
    </ul>
  </aside>
);

const Content = () => (
  <main className="content">
    <p>Your main content goes here.</p>
  </main>
);

export default function ResponsiveLayout() {
  const [isMobile, setIsMobile] = React.useState(window.innerWidth < 1024);
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (!mobile) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <div className="layout">
      <Navbar isMobile={isMobile} toggleMenu={() => setMenuOpen(!menuOpen)} />
      <Sidebar isMobile={isMobile} show={menuOpen} />
      <Content />
    </div>
  );
}
