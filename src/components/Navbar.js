import React, { useState } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-primary-blue font-poppins">
              IELTS Academy
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a
                href="#home"
                className="text-gray-700 hover:text-primary-blue px-3 py-2 text-sm font-medium transition-colors duration-200"
              >
                Home
              </a>
              <a
                href="#about"
                className="text-gray-700 hover:text-primary-blue px-3 py-2 text-sm font-medium transition-colors duration-200"
              >
                About
              </a>
              <a
                href="#courses"
                className="text-gray-700 hover:text-primary-blue px-3 py-2 text-sm font-medium transition-colors duration-200"
              >
                Courses
              </a>
              <a
                href="#contact"
                className="text-gray-700 hover:text-primary-blue px-3 py-2 text-sm font-medium transition-colors duration-200"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-primary-blue focus:outline-none focus:text-primary-blue transition-colors duration-200"
            >
              {isMenuOpen ? (
                <HiX className="h-6 w-6" />
              ) : (
                <HiMenu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
              <a
                href="#home"
                className="text-gray-700 hover:text-primary-blue block px-3 py-2 text-base font-medium transition-colors duration-200"
                onClick={toggleMenu}
              >
                Home
              </a>
              <a
                href="#about"
                className="text-gray-700 hover:text-primary-blue block px-3 py-2 text-base font-medium transition-colors duration-200"
                onClick={toggleMenu}
              >
                About
              </a>
              <a
                href="#courses"
                className="text-gray-700 hover:text-primary-blue block px-3 py-2 text-base font-medium transition-colors duration-200"
                onClick={toggleMenu}
              >
                Courses
              </a>
              <a
                href="#contact"
                className="text-gray-700 hover:text-primary-blue block px-3 py-2 text-base font-medium transition-colors duration-200"
                onClick={toggleMenu}
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
