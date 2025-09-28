import React from 'react';
import { FaEnvelope, FaPhone, FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Description */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-white font-poppins mb-4">
              IELTS Academy
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Your trusted partner in achieving IELTS success. Expert coaching, 
              personalized guidance, and proven results.
            </p>
          </div>

          {/* Contact Information */}
          <div className="text-center md:text-left">
            <h4 className="text-lg font-semibold text-white mb-4 font-poppins">
              Contact Info
            </h4>
            <div className="space-y-3">
              <div className="flex items-center justify-center md:justify-start">
                <FaEnvelope className="w-5 h-5 text-primary-blue mr-3" />
                <span className="text-gray-300">info@ieltsacademy.com</span>
              </div>
              <div className="flex items-center justify-center md:justify-start">
                <FaPhone className="w-5 h-5 text-primary-blue mr-3" />
                <span className="text-gray-300">+125-456-7880</span>
              </div>
            </div>
          </div>

          {/* Quick Links and Social Icons */}
          <div className="text-center md:text-left">
            <h4 className="text-lg font-semibold text-white mb-4 font-poppins">
              Quick Links
            </h4>
            <div className="space-y-2 mb-6">
              <a
                href="#home"
                className="block text-gray-300 hover:text-primary-blue transition-colors duration-200"
              >
                Home
              </a>
              <a
                href="#about"
                className="block text-gray-300 hover:text-primary-blue transition-colors duration-200"
              >
                About
              </a>
              <a
                href="#contact"
                className="block text-gray-300 hover:text-primary-blue transition-colors duration-200"
              >
                Contact
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex justify-center md:justify-start space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-blue transition-all duration-200 transform hover:scale-110"
              >
                <FaFacebookF className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-blue transition-all duration-200 transform hover:scale-110"
              >
                <FaInstagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-blue transition-all duration-200 transform hover:scale-110"
              >
                <FaLinkedinIn className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Border */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 IELTS Academy. All rights reserved. | Designed with ❤️ for your success
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
