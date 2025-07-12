import React from 'react';
import {
  EnvelopeIcon,
  MapPinIcon,
  PhoneIcon,
  GlobeAltIcon,
  AcademicCapIcon
} from '@heroicons/react/24/solid';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-gray-700 pb-10">

        {/* Logo and About */}
        <div>
          <div className="flex items-center space-x-3 mb-4">
            <img
              src="/logo.png"
              alt="Comsians GPA Buddy"
              className="h-12 w-12 rounded-full border-2 border-green-400 shadow-md"
            />
            <span className="text-xl font-bold text-green-400">Comsians GPA Buddy</span>
          </div>
          <p className="text-sm text-gray-400">
            Simplify GPA & CGPA calculations, plan your courses, and stay on track throughout your journey at COMSATS.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-green-400">Navigation</h3>
          <ul className="space-y-2">
            
            <li><a href="#" className="hover:text-green-400 transition">About</a></li>
            <li><a href="#" className="hover:text-green-400 transition">GPA Calculator</a></li>
            <li><a href="#" className="hover:text-green-400 transition">CGPA Calculator</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-green-400">Contact</h3>
          <ul className="text-sm space-y-3">
            <li className="flex items-start gap-2">
              <EnvelopeIcon className="h-5 w-5 text-green-400 mt-0.5" />
              <a href="mailto:support@cgpa-buddy.com" className="hover:text-green-400">
                contactdev712@gmail.com
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPinIcon className="h-5 w-5 text-green-400 mt-0.5" />
              COMSATS University, Islamabad
            </li>
          </ul>
        </div>

        {/* Social / Links Section (using icons symbolically) */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-green-400">Connect</h3>
          <div className="space-y-2 text-sm">
            <a href="https://github.com/saim712/ComsiansGpaBuddy" target='_blank' className="flex items-center gap-2 hover:text-green-400 transition">
              <AcademicCapIcon className="h-5 w-5 text-green-400" />
              GitHub Repository
            </a>
            
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="text-center mt-6 text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Comsians GPA Buddy — All rights reserved. Made with 💚 for COMSATS Students.
      </div>
    </footer>
  );
};

export default Footer;
