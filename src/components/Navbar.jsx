import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .navbar {
          position: sticky;
          top: 0;
          z-index: 100;
          font-family: 'Syne', sans-serif;
          background: rgba(15, 20, 30, 0.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(52, 211, 153, 0.12);
          transition: all 0.4s ease;
          padding: 0;
        }

        .navbar.scrolled {
          background: rgba(10, 14, 22, 0.95);
          box-shadow: 0 4px 32px rgba(0,0,0,0.4);
        }

        .navbar-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 14px 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo-area {
          display: flex;
          align-items: center;
          gap: 14px;
          text-decoration: none;
        }

        .logo-img-wrap {
          position: relative;
          width: 46px;
          height: 46px;
        }

        .logo-img-wrap::before {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: 50%;
          background: conic-gradient(from 180deg, #34d399, #10b981, #065f46, #34d399);
          animation: spin 4s linear infinite;
        }

        .logo-img-wrap img {
          position: relative;
          z-index: 1;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 2px solid #0f141e;
          object-fit: cover;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .logo-text {
          font-size: 1.2rem;
          font-weight: 800;
          letter-spacing: 0.02em;
          background: linear-gradient(135deg, #34d399 0%, #a7f3d0 60%, #6ee7b7 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 8px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-link {
          text-decoration: none;
          color: rgba(209, 250, 229, 0.7);
          font-weight: 600;
          font-size: 0.9rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          padding: 8px 18px;
          border-radius: 8px;
          position: relative;
          transition: color 0.3s ease;
        }

        .nav-link::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 8px;
          background: rgba(52, 211, 153, 0.08);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .nav-link:hover {
          color: #34d399;
        }

        .nav-link:hover::before {
          opacity: 1;
        }

        .nav-link-cta {
          background: linear-gradient(135deg, #065f46, #047857);
          color: #a7f3d0 !important;
          border: 1px solid rgba(52, 211, 153, 0.3);
          box-shadow: 0 0 20px rgba(52, 211, 153, 0.1);
          transition: all 0.3s ease !important;
        }

        .nav-link-cta:hover {
          background: linear-gradient(135deg, #047857, #059669) !important;
          box-shadow: 0 0 28px rgba(52, 211, 153, 0.25) !important;
          transform: translateY(-1px);
        }

        .nav-link-cta::before {
          display: none;
        }
      `}</style>

      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <a href="#" className="logo-area">
            <div className="logo-img-wrap">
              <img src="/logo.png" alt="Comsians GPA Buddy" />
            </div>
            <span className="logo-text">Comsians GPA Buddy</span>
          </a>

          <ul className="nav-links">
            <li><a href="#" className="nav-link">About</a></li>
            <li>
              <a
                href="https://github.com/saim712/ComsiansGpaBuddy"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link nav-link-cta"
              >
                ⭐ Contribute
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Navbar;