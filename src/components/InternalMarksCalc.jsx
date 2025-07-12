import React, { useState } from 'react';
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

  const handleMarksChange = (e) => {
    setMarks({
      ...marks,
      [e.target.name]: e.target.value
    });
  };

  const checkMarksValidity = () => {
    const marksArray = Object.values(marks).slice(0, 9); // exclude 'final'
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

    // ✅ Safely update just the final marks
    setMarks(prev => ({
      ...prev,
      final: totalMarks.toFixed(2)
    }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-green-100">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-lg p-8 border border-green-200">
        {/* Header */}
        <div className="flex items-center mb-6">
          <CalculatorIcon className="h-8 w-8 text-green-500 mr-2" />
          <h1 className="text-3xl font-bold text-green-700">Internal Marks Calculator</h1>
        </div>

        <p className="mb-6 text-green-600">Calculate your internal marks easily!</p>

        {/* Form */}
        <form onSubmit={handleCalculation} className="space-y-4">
          <input
            type="text"
            placeholder="Enter course name"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <div className="grid grid-cols-2 gap-4">
            {[
              "quiz1", "quiz2", "quiz3", "quiz4",
              "assignment1", "assignment2", "assignment3", "assignment4"
            ].map((name, index) => (
              <input
                key={index}
                type="text"
                name={name}
                placeholder={name.replace(/\d/, ' ') + name.slice(-1)}
                value={marks[name]}
                onChange={handleMarksChange}
                className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400"
              />
            ))}
            <input
              type="text"
              name="midterm"
              placeholder="Midterm"
              value={marks.midterm}
              onChange={handleMarksChange}
              className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 col-span-2"
            />
          </div>

          {/* <input
            type="text"
            placeholder="Enter total credit hours"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          /> */}

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-2 rounded-lg transition duration-200"
          >
            <CheckCircleIcon className="h-5 w-5" />
            Calculate
          </button>
        </form>

        {/* Result/Error Display */}
        <div className="mt-6">
          {error && (
            <div className="flex items-center text-red-600 bg-red-100 px-4 py-2 rounded-lg">
              <ExclamationCircleIcon className="h-5 w-5 mr-2" />
              <span>{error}</span>
            </div>
          )}

          {marks.final && !error && (
            <div className="flex items-center text-green-700 bg-green-100 px-4 py-2 rounded-lg mt-4">
              <CheckCircleIcon className="h-5 w-5 mr-2" />
              <span className="font-semibold">Your Internal Marks: {marks.final}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InternalMarksCalc;
