import React from 'react';
import studentImage from '../assets/student-studying.png';

const Hero = () => {
  return (
    <section id="home" className="bg-white py-16 lg:py-24 relative overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center min-h-[500px]">
        {/* Left side - Content */}
        <div className="flex-1 lg:pr-8">
          <div className="max-w-2xl mx-auto lg:mx-0 lg:ml-16 px-4 sm:px-6 lg:px-8 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 font-poppins leading-tight">
              Crack IELTS with{' '}
              <span className="text-primary-blue">Confidence</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-gray-600 leading-relaxed">
              Expert coaching to help you achieve your desired IELTS score
            </p>
            <div className="mt-8">
              <button className="bg-primary-blue text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl">
                Join Now
              </button>
            </div>
          </div>
        </div>

        {/* Right side - Image */}
        <div className="flex-1 lg:absolute lg:right-0 lg:top-0 lg:bottom-0 lg:w-1/2 mt-8 lg:mt-0">
          <div className="h-64 lg:h-full w-full">
            <img 
              src={studentImage}
              alt="Student studying with laptop and tablet"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
