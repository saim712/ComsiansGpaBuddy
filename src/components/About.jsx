import React from 'react';

const About = () => {
  return (
    <div className="min-h-[80vh] w-[90vw] mx-auto flex items-center justify-center bg-gradient-to-br from-green-100 via-white to-green-200 px-8 py-16 mt-12 mb-12">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl border-2 border-green-300 p-12 flex flex-col md:flex-row items-center gap-12">
        {/* Image Section */}
        <div className="flex-shrink-0 relative md:mr-12">
          <img
            src="/download.jpeg"
            alt="Dace"
            className="w-80 h-80 rounded-full border-4 border-green-400 shadow-xl object-cover bg-green-50"
          />
          <span className="absolute bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-full text-xl font-bold shadow-lg">
            🌟
          </span>
        </div>
        {/* Text Section */}
        <div className="flex-1">
          <h2 className="text-5xl font-extrabold text-green-700 mb-6 drop-shadow-lg">
            About Comsians GPA Buddy
          </h2>
          <p className="text-2xl text-green-900 mb-6 leading-relaxed font-medium">
            <span className="font-bold text-green-600">Comsians GPA Buddy</span> is your trusted companion for calculating and tracking your academic performance at COMSATS. Our intuitive tools help you compute your GPA, internal marks, and more, all in a beautiful, easy-to-use interface.
          </p>
          <ul className="list-disc pl-8 text-green-800 space-y-3 text-xl font-semibold">
            <li className="flex items-center gap-2">✅ Fast and accurate GPA calculations</li>
            <li className="flex items-center gap-2">📝 Internal marks calculator for quizzes, assignments, and midterms</li>
            <li className="flex items-center gap-2">🎨 Modern, responsive design with a fresh green & white theme</li>
            <li className="flex items-center gap-2">🌍 Open-source and community-driven</li>
          </ul>
          <div className="mt-8 flex gap-6">
            <a
              href="https://github.com/ComsiansGpaBuddy/ComsiansGpaBuddy"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-green-500 hover:bg-green-600 text-white text-xl font-bold rounded-xl shadow-lg transition duration-200 flex items-center gap-2"
            >
              🚀 Contribute on GitHub
            </a>
            {/* <a
              href="#"
              className="px-8 py-3 bg-green-100 hover:bg-green-200 text-green-700 text-xl font-semibold rounded-xl shadow-lg transition duration-200 flex items-center gap-2"
            >
              📧 Contact Us
            </a> */}
          </div>
        </div>
      </div>
    </div>
    );
};

export default About;