import React, { useState, useEffect, useRef } from 'react';
import {
  CalculatorIcon,
  CheckCircleIcon,
  ExclamationCircleIcon
} from '@heroicons/react/24/solid';

const InternalMarksCalc = () => {
  const [marks, setMarks] = useState({
    quiz1: '',
    quiz2: '',
    quiz3: '',
    quiz4: '',
    assignment1: '',
    assignment2: '',
    assignment3: '',
    assignment4: '',
    midterm: '',
    final: ''
  });

  const [error, setError] = useState("");
  const [animateResult, setAnimateResult] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    setTimeout(() => {
      el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 80);
  }, []);

  const handleMarksChange = (e) => {
    setMarks({ ...marks, [e.target.name]: e.target.value });
  };

  const checkMarksValidity = () => {
    const marksArray = Object.values(marks).slice(0, 9);
    for (let i = 0; i < marksArray.length; i++) {
      if (marksArray[i] === '' || isNaN(marksArray[i])) {
        setError("Please enter valid marks for all fields.");
        return false;
      } else if (parseFloat(marksArray[i]) < 0 || parseFloat(marksArray[i]) > 100) {
        setError("Marks should be between 0 and 100.");
        return false;
      }
    }
    setError("");
    return true;
  };

  const handleCalculation = (e) => {
    e.preventDefault();
    if (!checkMarksValidity()) return;

    const quizTotal = (parseFloat(marks.quiz1) + parseFloat(marks.quiz2) + parseFloat(marks.quiz3) + parseFloat(marks.quiz4)) / 40;
    const assignmentTotal = (parseFloat(marks.assignment1) + parseFloat(marks.assignment2) + parseFloat(marks.assignment3) + parseFloat(marks.assignment4)) / 40;
    const midterm = parseFloat(marks.midterm) / 25;

    const totalMarks = ((quizTotal * 15) + (assignmentTotal * 10) + (midterm * 25));

    setMarks(prev => ({ ...prev, final: totalMarks.toFixed(2) }));
    setAnimateResult(false);
    setTimeout(() => setAnimateResult(true), 50);
  };

  const fields = [
    { name: 'quiz1', label: 'Quiz 1' },
    { name: 'quiz2', label: 'Quiz 2' },
    { name: 'quiz3', label: 'Quiz 3' },
    { name: 'quiz4', label: 'Quiz 4' },
    { name: 'assignment1', label: 'Assignment 1' },
    { name: 'assignment2', label: 'Assignment 2' },
    { name: 'assignment3', label: 'Assignment 3' },
    { name: 'assignment4', label: 'Assignment 4' },
  ];

  const getScoreColor = (val) => {
    const v = parseFloat(val);
    if (v >= 35) return '#34d399';
    if (v >= 25) return '#fbbf24';
    return '#f87171';
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .im-page {
          font-family: 'DM Sans', sans-serif;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 16px;
          background: linear-gradient(135deg, #080c14 0%, #0d1520 50%, #0a1018 100%);
          position: relative;
          overflow: hidden;
        }

        .im-page::before {
          content: '';
          position: absolute;
          top: -200px;
          left: 50%;
          transform: translateX(-50%);
          width: 800px;
          height: 800px;
          background: radial-gradient(ellipse, rgba(52,211,153,0.06) 0%, transparent 60%);
          pointer-events: none;
        }

        .im-card {
          width: 100%;
          max-width: 560px;
          background: rgba(13, 18, 28, 0.9);
          border: 1px solid rgba(52, 211, 153, 0.15);
          border-radius: 24px;
          padding: 44px;
          box-shadow: 0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(52,211,153,0.04);
          backdrop-filter: blur(8px);
          position: relative;
        }

        .im-header {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 8px;
        }

        .im-header-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: linear-gradient(135deg, #065f46, #047857);
          border: 1px solid rgba(52,211,153,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #a7f3d0;
          flex-shrink: 0;
        }

        .im-title {
          font-family: 'Syne', sans-serif;
          font-size: 1.7rem;
          font-weight: 800;
          color: #ecfdf5;
          line-height: 1.2;
        }

        .im-title span {
          background: linear-gradient(135deg, #34d399, #6ee7b7);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .im-subtitle {
          font-size: 0.85rem;
          color: rgba(209,250,229,0.4);
          margin-bottom: 28px;
          margin-top: 6px;
        }

        /* Section labels */
        .im-section {
          margin-bottom: 20px;
        }

        .im-section-title {
          font-family: 'Syne', sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(52,211,153,0.6);
          margin-bottom: 10px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .im-section-title::after {
          content: '';
          flex: 1;
          height: 1px;
          background: rgba(52,211,153,0.1);
        }

        .im-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }

        .im-input-wrap {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .im-input-label {
          font-size: 0.72rem;
          color: rgba(209,250,229,0.35);
          font-weight: 500;
          padding-left: 2px;
          letter-spacing: 0.02em;
        }

        .im-input {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(52,211,153,0.12);
          border-radius: 10px;
          padding: 10px 14px;
          color: #d1fae5;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.88rem;
          outline: none;
          transition: all 0.25s ease;
          width: 100%;
          box-sizing: border-box;
        }

        .im-input::placeholder {
          color: rgba(209,250,229,0.2);
        }

        .im-input:focus {
          background: rgba(52,211,153,0.06);
          border-color: rgba(52,211,153,0.4);
          box-shadow: 0 0 0 3px rgba(52,211,153,0.08);
        }

        .im-input-full {
          grid-column: 1 / -1;
        }

        .im-name-input {
          width: 100%;
          margin-bottom: 20px;
        }

        .btn-calculate-full {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 13px 24px;
          background: linear-gradient(135deg, #065f46, #047857);
          border: 1px solid rgba(52,211,153,0.3);
          color: #a7f3d0;
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 0.92rem;
          border-radius: 12px;
          cursor: pointer;
          box-shadow: 0 4px 24px rgba(52,211,153,0.15);
          transition: all 0.3s ease;
          margin-top: 24px;
        }

        .btn-calculate-full:hover {
          background: linear-gradient(135deg, #047857, #059669);
          box-shadow: 0 6px 32px rgba(52,211,153,0.28);
          transform: translateY(-2px);
        }

        .btn-calculate-full svg {
          width: 18px;
          height: 18px;
        }

        /* Result */
        .im-result {
          margin-top: 24px;
          animation: resultPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes resultPop {
          from { opacity: 0; transform: scale(0.92) translateY(12px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }

        .im-result-card {
          display: flex;
          align-items: center;
          gap: 18px;
          padding: 18px 22px;
          background: rgba(52,211,153,0.06);
          border: 1px solid rgba(52,211,153,0.2);
          border-radius: 14px;
        }

        .im-result-icon {
          color: #34d399;
          width: 28px;
          height: 28px;
          flex-shrink: 0;
        }

        .im-result-label {
          font-size: 0.78rem;
          color: rgba(209,250,229,0.45);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          margin-bottom: 3px;
        }

        .im-result-value {
          font-family: 'Syne', sans-serif;
          font-size: 1.8rem;
          font-weight: 800;
        }

        .im-error {
          margin-top: 18px;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 16px;
          background: rgba(248,113,113,0.08);
          border: 1px solid rgba(248,113,113,0.2);
          border-radius: 12px;
          color: #fca5a5;
          font-size: 0.88rem;
        }

        .im-error svg {
          width: 18px;
          height: 18px;
          flex-shrink: 0;
        }

        .divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(52,211,153,0.12), transparent);
          margin: 20px 0;
        }
      `}</style>

      <div className="im-page">
        <div className="im-card" ref={containerRef}>
          {/* Header */}
          <div className="im-header">
            <div className="im-header-icon">
              <CalculatorIcon style={{ width: 24, height: 24 }} />
            </div>
            <div>
              <h1 className="im-title">Internal <span>Marks</span></h1>
            </div>
          </div>
          <p className="im-subtitle">Calculate your internal marks easily — quizzes, assignments & midterm</p>

          <form onSubmit={handleCalculation}>
            {/* Course name */}
            <input
              type="text"
              placeholder="Course name (optional)"
              className="im-input im-name-input"
            />

            {/* Quizzes */}
            <div className="im-section">
              <div className="im-section-title">Quizzes <span style={{ color: 'rgba(209,250,229,0.25)', fontSize: '0.65rem' }}>(out of 10 each)</span></div>
              <div className="im-grid">
                {fields.slice(0, 4).map((f) => (
                  <div key={f.name} className="im-input-wrap">
                    <span className="im-input-label">{f.label}</span>
                    <input
                      type="text"
                      name={f.name}
                      placeholder="0 – 10"
                      value={marks[f.name]}
                      onChange={handleMarksChange}
                      className="im-input"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Assignments */}
            <div className="im-section">
              <div className="im-section-title">Assignments <span style={{ color: 'rgba(209,250,229,0.25)', fontSize: '0.65rem' }}>(out of 10 each)</span></div>
              <div className="im-grid">
                {fields.slice(4, 8).map((f) => (
                  <div key={f.name} className="im-input-wrap">
                    <span className="im-input-label">{f.label}</span>
                    <input
                      type="text"
                      name={f.name}
                      placeholder="0 – 10"
                      value={marks[f.name]}
                      onChange={handleMarksChange}
                      className="im-input"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Midterm */}
            <div className="im-section">
              <div className="im-section-title">Midterm <span style={{ color: 'rgba(209,250,229,0.25)', fontSize: '0.65rem' }}>(out of 25)</span></div>
              <div className="im-input-wrap">
                <span className="im-input-label">Midterm Marks</span>
                <input
                  type="text"
                  name="midterm"
                  placeholder="0 – 25"
                  value={marks.midterm}
                  onChange={handleMarksChange}
                  className="im-input"
                />
              </div>
            </div>

            <button type="submit" className="btn-calculate-full">
              <CheckCircleIcon style={{ width: 20, height: 20 }} />
              Calculate Internal Marks
            </button>
          </form>

          {error && (
            <div className="im-error">
              <ExclamationCircleIcon style={{ width: 18, height: 18 }} />
              <span>{error}</span>
            </div>
          )}

          {marks.final && !error && animateResult && (
            <div className="im-result">
              <div className="im-result-card">
                <CheckCircleIcon className="im-result-icon" />
                <div>
                  <div className="im-result-label">Your Internal Marks</div>
                  <div className="im-result-value" style={{ color: getScoreColor(marks.final) }}>
                    {marks.final} <span style={{ fontSize: '1rem', color: 'rgba(209,250,229,0.3)', fontWeight: 400 }}>/ 50</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default InternalMarksCalc;