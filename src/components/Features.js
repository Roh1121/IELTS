import React from 'react';
import { FaMicrophone, FaClipboardList, FaRobot, FaUserTie } from 'react-icons/fa';

const Features = () => {
  const features = [
    {
      icon: <FaMicrophone className="w-8 h-8 text-primary-blue" />,
      title: "Speaking Practice",
      description: "Improve your speaking with interactive sessions"
    },
    {
      icon: <FaClipboardList className="w-8 h-8 text-primary-blue" />,
      title: "Mock Tests",
      description: "Practice with realistic IELTS mock tests"
    },
    {
      icon: <FaRobot className="w-8 h-8 text-primary-blue" />,
      title: "AI Band Score",
      description: "AI-driven prediction of your IELTS band score"
    },
    {
      icon: <FaUserTie className="w-8 h-8 text-primary-blue" />,
      title: "Expert Mentorship",
      description: "Guidance from experienced IELTS trainers"
    }
  ];

  return (
    <section className="bg-gray-50 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-poppins mb-4">
            Why Choose IELTS Academy?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive features designed to help you excel in your IELTS journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 text-center group hover:transform hover:scale-105"
            >
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-primary-blue group-hover:text-white transition-all duration-300">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 font-poppins">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
