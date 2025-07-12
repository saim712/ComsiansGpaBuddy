import React, { useState } from 'react';

const CgpaCalculator = () => {
  // Default to 4 courses
  const [courses, setCourses] = useState([
    { courseName: '', creditHours: '', gpa: '' },
    { courseName: '', creditHours: '', gpa: '' },
    { courseName: '', creditHours: '', gpa: '' },
    { courseName: '', creditHours: '', gpa: '' }
  ]);
  const [cgpa, setCgpa] = useState(null);
  const [error, setError] = useState("");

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
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-indigo-100">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8 border border-indigo-200">
        <h1 className="text-3xl font-bold text-indigo-700 mb-6">CGPA Calculator</h1>

        <form onSubmit={handleSubmission} className="space-y-4">
          {courses.map((course, index) => (
            <div key={index} className="grid grid-cols-4 gap-4 items-center">
              <input
                type="text"
                placeholder="Course Name"
                value={course.courseName}
                onChange={(e) => handleChange(index, 'courseName', e.target.value)}
                className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
              />
              <input
                type="number"
                placeholder="Credit Hours"
                value={course.creditHours}
                onChange={(e) => handleChange(index, 'creditHours', e.target.value)}
                className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
              />
              <input
                type="number"
                step="0.01"
                placeholder="GPA"
                value={course.gpa}
                onChange={(e) => handleChange(index, 'gpa', e.target.value)}
                className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
              />
              <button
                type="button"
                onClick={() => removeCourse(index)}
                className="bg-red-400 hover:bg-red-600 text-white font-bold py-2 px-3 rounded-lg"
                disabled={courses.length === 1}
                title="Remove this course"
              >
                ✖
              </button>
            </div>
          ))}

          <div className="flex justify-between mt-4">
            <button
              onClick={addCourse}
              className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg"
              type="button"
            >
              + Add Course
            </button>

            <button
              type="submit"
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg"
            >
              Calculate CGPA
            </button>
          </div>
        </form>

        {/* Show CGPA or Error */}
        {error && (
          <div className="mt-4 text-red-600 font-medium bg-red-100 p-2 rounded-md">
            {error}
          </div>
        )}

        {cgpa && (
          <div className="mt-4 text-green-700 font-semibold bg-green-100 p-3 rounded-lg text-lg">
            🎓 Your CGPA is: {cgpa}
          </div>
        )}
      </div>
    </div>
  );
};

export default CgpaCalculator;