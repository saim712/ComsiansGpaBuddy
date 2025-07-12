import React from 'react';




const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white shadow-lg py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
        
        {/* Logo Section */}
        <div className="flex items-center space-x-4">
          <img
            src="/logo.png"
            alt="Comsians GPA Buddy"
            className="h-12 w-12 rounded-full border-2 border-green-400 shadow-md hover:scale-105 transition-transform duration-300"
          />
          <h1 className="text-2xl font-bold text-green-300 tracking-wide drop-shadow-lg">
            Comsians GPA Buddy
          </h1>
        </div>

        {/* Nav Links */}
        <ul className="flex space-x-8 text-lg font-medium">
          <li>
            <a
              href="#"
              className="relative group"
            >
              <span className="text-white group-hover:text-green-400 transition duration-300">
                About
              </span>
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-green-400 transition-all group-hover:w-full"></span>
            </a>
          </li>
          <li>
            <a
              href="https://github.com/saim712/ComsiansGpaBuddy"
              target='_blank'
              className="relative group"
            >
              <span className="text-white group-hover:text-green-400 transition duration-300">
                Contribute
              </span>
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-green-400 transition-all group-hover:w-full"></span>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
