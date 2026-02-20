import React from 'react';
import {
  EnvelopeIcon,
  MapPinIcon,
  AcademicCapIcon
} from '@heroicons/react/24/solid';

const Footer = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .footer {
          font-family: 'DM Sans', sans-serif;
          background: linear-gradient(180deg, #0a0f1a 0%, #060a12 100%);
          border-top: 1px solid rgba(52, 211, 153, 0.12);
          padding: 56px 0 28px;
          position: relative;
          overflow: hidden;
        }

        .footer::before {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 600px;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(52, 211, 153, 0.5), transparent);
        }

        .footer::after {
          content: '';
          position: absolute;
          top: -80px;
          right: -80px;
          width: 280px;
          height: 280px;
          background: radial-gradient(circle, rgba(52, 211, 153, 0.04) 0%, transparent 70%);
          pointer-events: none;
        }

        .footer-inner {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 32px;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 40px;
          padding-bottom: 40px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }

        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr 1fr; }
        }

        .footer-brand {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .footer-logo-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .footer-logo-img {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 2px solid rgba(52, 211, 153, 0.4);
          object-fit: cover;
        }

        .footer-brand-name {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 1rem;
          background: linear-gradient(135deg, #34d399, #a7f3d0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .footer-tagline {
          font-size: 0.85rem;
          color: rgba(160, 190, 170, 0.6);
          line-height: 1.6;
        }

        .footer-col-title {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 0.78rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #34d399;
          margin-bottom: 18px;
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .footer-links a {
          color: rgba(209, 250, 229, 0.55);
          text-decoration: none;
          font-size: 0.88rem;
          transition: color 0.25s ease;
          display: flex;
          align-items: flex-start;
          gap: 8px;
        }

        .footer-links a:hover {
          color: #34d399;
        }

        .footer-links svg {
          width: 16px;
          height: 16px;
          color: rgba(52, 211, 153, 0.6);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .footer-bottom {
          padding-top: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
        }

        .footer-copy {
          font-size: 0.8rem;
          color: rgba(160, 190, 170, 0.4);
        }

        .footer-copy span {
          color: rgba(52, 211, 153, 0.6);
        }
      `}</style>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <div className="footer-logo-row">
                <img src="/logo.png" alt="Comsians GPA Buddy" className="footer-logo-img" />
                <span className="footer-brand-name">Comsians GPA Buddy</span>
              </div>
              <p className="footer-tagline">
                Simplify GPA & CGPA calculations, plan your courses, and stay on track throughout your journey at COMSATS.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <p className="footer-col-title">Navigation</p>
              <ul className="footer-links">
                <li><a href="#">About</a></li>
                <li><a href="#">GPA Calculator</a></li>
                <li><a href="#">CGPA Calculator</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <p className="footer-col-title">Contact</p>
              <ul className="footer-links">
                <li>
                  <a href="mailto:contactdev712@gmail.com">
                    <EnvelopeIcon />
                    contactdev712@gmail.com
                  </a>
                </li>
                <li>
                  <a href="#">
                    <MapPinIcon />
                    COMSATS University, Islamabad
                  </a>
                </li>
              </ul>
            </div>

            {/* Connect */}
            <div>
              <p className="footer-col-title">Connect</p>
              <ul className="footer-links">
                <li>
                  <a href="https://github.com/saim712/ComsiansGpaBuddy" target="_blank" rel="noopener noreferrer">
                    <AcademicCapIcon />
                    GitHub Repository
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-copy">
              &copy; {new Date().getFullYear()} <span>Comsians GPA Buddy</span> — All rights reserved. Made with <span>💚</span> for COMSATS Students.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;