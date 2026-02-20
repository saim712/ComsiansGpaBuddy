import React, { useState, useEffect, useRef } from 'react';

const CgpaCalculator = () => {
  const [courses, setCourses] = useState([
    { courseName: '', creditHours: '', gpa: '' },
    { courseName: '', creditHours: '', gpa: '' },
    { courseName: '', creditHours: '', gpa: '' },
    { courseName: '', creditHours: '', gpa: '' }
  ]);
  const [cgpa, setCgpa] = useState(null);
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

  const handleChange = (index, field, value) => {
    const updatedCourses = [...courses];
    updatedCourses[index][field] = value;
    setCourses(updatedCourses);
  };

  const addCourse = (e) => {
    e.preventDefault();
    setCourses([...courses, { courseName: '', creditHours: '', gpa: '' }]);
  };

  const removeCourse = (index) => {
    if (courses.length > 1) {
      const updatedCourses = courses.filter((_, i) => i !== index);
      setCourses(updatedCourses);
    }
  };

  const handleSubmission = (e) => {
    e.preventDefault();
    let totalPoints = 0;
    let totalCredits = 0;

    for (let course of courses) {
      const gpa = parseFloat(course.gpa);
      const credit = parseFloat(course.creditHours);

      if (isNaN(gpa) || isNaN(credit) || gpa < 0 || gpa > 4 || credit <= 0) {
        setError("Please enter valid GPA (0–4) and Credit Hours (>0) for all courses.");
        setCgpa(null);
        return;
      }

      totalPoints += gpa * credit;
      totalCredits += credit;
    }

    const calculatedCgpa = totalPoints / totalCredits;
    setCgpa(calculatedCgpa.toFixed(2));
    setError("");
    setAnimateResult(false);
    setTimeout(() => setAnimateResult(true), 50);
  };

  const getGpaColor = (val) => {
    const v = parseFloat(val);
    if (v >= 3.5) return '#34d399';
    if (v >= 2.5) return '#fbbf24';
    return '#f87171';
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .cgpa-page {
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

        .cgpa-page::before {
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

        .cgpa-page::after {
          content: '';
          position: absolute;
          bottom: -100px;
          right: -100px;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(16,185,129,0.04) 0%, transparent 65%);
          pointer-events: none;
        }

        .cgpa-card {
          width: 100%;
          max-width: 720px;
          background: rgba(13, 18, 28, 0.9);
          border: 1px solid rgba(52, 211, 153, 0.15);
          border-radius: 24px;
          padding: 44px;
          box-shadow: 0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(52,211,153,0.04);
          position: relative;
          backdrop-filter: blur(8px);
        }

        .cgpa-header {
          margin-bottom: 32px;
        }

        .cgpa-label {
          display: inline-block;
          font-family: 'Syne', sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #34d399;
          background: rgba(52, 211, 153, 0.08);
          border: 1px solid rgba(52, 211, 153, 0.2);
          padding: 4px 12px;
          border-radius: 100px;
          margin-bottom: 12px;
        }

        .cgpa-title {
          font-family: 'Syne', sans-serif;
          font-size: 2rem;
          font-weight: 800;
          color: #ecfdf5;
          line-height: 1.2;
        }

        .cgpa-title span {
          background: linear-gradient(135deg, #34d399, #6ee7b7);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .cgpa-subtitle {
          font-size: 0.88rem;
          color: rgba(209,250,229,0.45);
          margin-top: 6px;
        }

        /* Column headers */
        .cgpa-col-headers {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 40px;
          gap: 12px;
          padding: 0 0 8px;
          border-bottom: 1px solid rgba(52,211,153,0.1);
          margin-bottom: 16px;
        }

        .col-header {
          font-family: 'Syne', sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(52,211,153,0.5);
        }

        /* Course rows */
        .course-row {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 40px;
          gap: 12px;
          align-items: center;
          margin-bottom: 10px;
          animation: slideIn 0.3s ease;
        }

        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-16px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .cgpa-input {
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

        .cgpa-input::placeholder {
          color: rgba(209,250,229,0.25);
        }

        .cgpa-input:focus {
          background: rgba(52,211,153,0.06);
          border-color: rgba(52,211,153,0.4);
          box-shadow: 0 0 0 3px rgba(52,211,153,0.08);
        }

        /* Remove button */
        .btn-remove {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: rgba(248,113,113,0.08);
          border: 1px solid rgba(248,113,113,0.15);
          color: rgba(248,113,113,0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.25s ease;
          font-size: 0.85rem;
          flex-shrink: 0;
        }

        .btn-remove:hover:not(:disabled) {
          background: rgba(248,113,113,0.16);
          border-color: rgba(248,113,113,0.35);
          color: #f87171;
        }

        .btn-remove:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        /* Actions */
        .cgpa-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 24px;
          gap: 12px;
        }

        .btn-add {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 22px;
          background: transparent;
          border: 1px solid rgba(52,211,153,0.25);
          color: #34d399;
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 0.85rem;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .btn-add:hover {
          background: rgba(52,211,153,0.08);
          border-color: rgba(52,211,153,0.45);
        }

        .btn-calculate {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 11px 28px;
          background: linear-gradient(135deg, #065f46, #047857);
          border: 1px solid rgba(52,211,153,0.3);
          color: #a7f3d0;
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 0.88rem;
          border-radius: 10px;
          cursor: pointer;
          box-shadow: 0 4px 20px rgba(52,211,153,0.15);
          transition: all 0.3s ease;
        }

        .btn-calculate:hover {
          background: linear-gradient(135deg, #047857, #059669);
          box-shadow: 0 6px 28px rgba(52,211,153,0.28);
          transform: translateY(-1px);
        }

        /* Result */
        .cgpa-result {
          margin-top: 28px;
          animation: resultPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes resultPop {
          from { opacity: 0; transform: scale(0.92) translateY(12px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }

        .cgpa-result-card {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 20px 24px;
          background: rgba(52,211,153,0.06);
          border: 1px solid rgba(52,211,153,0.2);
          border-radius: 14px;
        }

        .cgpa-result-icon {
          font-size: 2rem;
          flex-shrink: 0;
        }

        .cgpa-result-label {
          font-size: 0.8rem;
          color: rgba(209,250,229,0.5);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .cgpa-result-value {
          font-family: 'Syne', sans-serif;
          font-size: 2.2rem;
          font-weight: 800;
          line-height: 1;
        }

        .cgpa-error {
          margin-top: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 18px;
          background: rgba(248,113,113,0.08);
          border: 1px solid rgba(248,113,113,0.2);
          border-radius: 12px;
          color: #fca5a5;
          font-size: 0.88rem;
        }

        .divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(52,211,153,0.15), transparent);
          margin: 24px 0;
        }
      `}</style>

      <div className="cgpa-page">
        <div className="cgpa-card" ref={containerRef}>
          <div className="cgpa-header">
            <div className="cgpa-label">COMSATS University</div>
            <h1 className="cgpa-title">CGPA <span>Calculator</span></h1>
            <p className="cgpa-subtitle">Enter your course details below to compute your CGPA</p>
          </div>

          <form onSubmit={handleSubmission}>
            <div className="cgpa-col-headers">
              <span className="col-header">Course Name</span>
              <span className="col-header">Credit Hrs</span>
              <span className="col-header">GPA</span>
              <span></span>
            </div>

            {courses.map((course, index) => (
              <div key={index} className="course-row">
                <input
                  type="text"
                  placeholder="e.g. Data Structures"
                  value={course.courseName}
                  onChange={(e) => handleChange(index, 'courseName', e.target.value)}
                  className="cgpa-input"
                />
                <input
                  type="number"
                  placeholder="3"
                  value={course.creditHours}
                  onChange={(e) => handleChange(index, 'creditHours', e.target.value)}
                  className="cgpa-input"
                />
                <input
                  type="number"
                  step="0.01"
                  placeholder="3.50"
                  value={course.gpa}
                  onChange={(e) => handleChange(index, 'gpa', e.target.value)}
                  className="cgpa-input"
                />
                <button
                  type="button"
                  onClick={() => removeCourse(index)}
                  className="btn-remove"
                  disabled={courses.length === 1}
                  title="Remove course"
                >
                  ✕
                </button>
              </div>
            ))}

            <div className="divider" />

            <div className="cgpa-actions">
              <button onClick={addCourse} className="btn-add" type="button">
                + Add Course
              </button>
              <button type="submit" className="btn-calculate">
                🎓 Calculate CGPA
              </button>
            </div>
          </form>

          {error && (
            <div className="cgpa-error">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {cgpa && animateResult && (
            <div className="cgpa-result">
              <div className="cgpa-result-card">
                <div className="cgpa-result-icon">🎓</div>
                <div>
                  <div className="cgpa-result-label">Your CGPA</div>
                  <div className="cgpa-result-value" style={{ color: getGpaColor(cgpa) }}>
                    {cgpa}
                  </div>
                </div>
                <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(209,250,229,0.4)', fontFamily: 'Syne', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    out of
                  </div>
                  <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.1rem', color: 'rgba(209,250,229,0.3)' }}>
                    4.00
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

export default CgpaCalculator;