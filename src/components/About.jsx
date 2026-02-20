import React, { useEffect, useRef } from 'react';

const About = () => {
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 100);
  }, []);

  const features = [
    { icon: '✅', text: 'Fast and accurate GPA calculations' },
    { icon: '📝', text: 'Internal marks calculator for quizzes, assignments, and midterms' },
    { icon: '🎨', text: 'Modern, responsive design with an elegant dark theme' },
    { icon: '🌍', text: 'Open-source and community-driven' },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .about-page {
          font-family: 'DM Sans', sans-serif;
          min-height: 80vh;
          width: 90vw;
          max-width: 1200px;
          margin: 48px auto;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .about-card {
          width: 100%;
          background: linear-gradient(135deg, rgba(15,20,30,0.95) 0%, rgba(10,14,22,0.98) 100%);
          border: 1px solid rgba(52, 211, 153, 0.15);
          border-radius: 24px;
          padding: 56px;
          display: flex;
          align-items: center;
          gap: 64px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 24px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(52,211,153,0.05);
        }

        .about-card::before {
          content: '';
          position: absolute;
          top: -100px;
          right: -100px;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(52,211,153,0.07) 0%, transparent 65%);
          pointer-events: none;
        }

        .about-card::after {
          content: '';
          position: absolute;
          bottom: -80px;
          left: -80px;
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 65%);
          pointer-events: none;
        }

        @media (max-width: 768px) {
          .about-card { flex-direction: column; padding: 32px; gap: 32px; }
        }

        /* Image */
        .about-img-wrap {
          flex-shrink: 0;
          position: relative;
        }

        .about-img-ring {
          width: 200px;
          height: 200px;
          border-radius: 50%;
          padding: 3px;
          background: linear-gradient(135deg, #34d399, #065f46, #a7f3d0);
          flex-shrink: 0;
        }

        .about-img-ring img {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          border: 4px solid #0a0f1a;
          display: block;
        }

        .about-badge {
          position: absolute;
          bottom: 8px;
          right: 8px;
          background: linear-gradient(135deg, #065f46, #047857);
          border: 1px solid rgba(52,211,153,0.4);
          color: #a7f3d0;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.3rem;
          box-shadow: 0 4px 16px rgba(0,0,0,0.4);
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { box-shadow: 0 4px 16px rgba(0,0,0,0.4), 0 0 0 0 rgba(52,211,153,0.3); }
          50% { box-shadow: 0 4px 16px rgba(0,0,0,0.4), 0 0 0 8px rgba(52,211,153,0); }
        }

        /* Text */
        .about-content {
          flex: 1;
          position: relative;
          z-index: 1;
        }

        .about-label {
          display: inline-block;
          font-family: 'Syne', sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #34d399;
          background: rgba(52, 211, 153, 0.08);
          border: 1px solid rgba(52, 211, 153, 0.2);
          padding: 4px 14px;
          border-radius: 100px;
          margin-bottom: 16px;
        }

        .about-title {
          font-family: 'Syne', sans-serif;
          font-size: 2.4rem;
          font-weight: 800;
          line-height: 1.15;
          color: #ecfdf5;
          margin-bottom: 18px;
        }

        .about-title span {
          background: linear-gradient(135deg, #34d399, #6ee7b7);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .about-desc {
          font-size: 1rem;
          color: rgba(209, 250, 229, 0.6);
          line-height: 1.7;
          margin-bottom: 28px;
        }

        .about-features {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 32px;
        }

        .about-feature-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 16px;
          background: rgba(52, 211, 153, 0.05);
          border: 1px solid rgba(52, 211, 153, 0.1);
          border-radius: 10px;
          color: rgba(209, 250, 229, 0.75);
          font-size: 0.9rem;
          transition: all 0.3s ease;
        }

        .about-feature-item:hover {
          background: rgba(52, 211, 153, 0.1);
          border-color: rgba(52, 211, 153, 0.25);
          color: #d1fae5;
          transform: translateX(4px);
        }

        .about-feature-icon {
          font-size: 1.1rem;
          flex-shrink: 0;
        }

        .about-actions {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 28px;
          background: linear-gradient(135deg, #065f46, #047857);
          color: #a7f3d0;
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 0.9rem;
          border-radius: 10px;
          text-decoration: none;
          border: 1px solid rgba(52,211,153,0.3);
          box-shadow: 0 4px 20px rgba(52,211,153,0.15);
          transition: all 0.3s ease;
        }

        .btn-primary:hover {
          background: linear-gradient(135deg, #047857, #059669);
          box-shadow: 0 6px 28px rgba(52,211,153,0.3);
          transform: translateY(-2px);
        }
      `}</style>

      <div className="about-page">
        <div className="about-card" ref={cardRef}>
          {/* Image */}
          <div className="about-img-wrap">
            <div className="about-img-ring">
              <img src="/download.jpeg" alt="Comsians GPA Buddy" />
            </div>
            <div className="about-badge">🌟</div>
          </div>

          {/* Content */}
          <div className="about-content">
            <span className="about-label">About Us</span>
            <h2 className="about-title">
              Comsians <span>GPA Buddy</span>
            </h2>
            <p className="about-desc">
              Your trusted companion for calculating and tracking academic performance at COMSATS. Our intuitive tools help you compute your GPA, internal marks, and more — all in a beautiful, easy-to-use interface.
            </p>

            <div className="about-features">
              {features.map((f, i) => (
                <div className="about-feature-item" key={i}>
                  <span className="about-feature-icon">{f.icon}</span>
                  {f.text}
                </div>
              ))}
            </div>

            <div className="about-actions">
              <a
                href="https://github.com/ComsiansGpaBuddy/ComsiansGpaBuddy"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                🚀 Contribute on GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;