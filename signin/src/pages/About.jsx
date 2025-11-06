import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const About = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = 'auto';
    document.body.style.height = 'auto';
    return () => {
      document.body.style.overflow = '';
      document.body.style.height = '';
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 via-purple-800 to-indigo-900">
      {/* Navigation */}
      <nav className="bg-gray-900 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <button onClick={() => navigate('/')} className="flex items-center space-x-3 hover:opacity-80 transition">
                <div className="bg-gray-700 p-2 rounded">
                  <span className="text-2xl">🎓</span>
                </div>
                <span className="text-white text-xl font-semibold">Student Activity Hub</span>
              </button>
            </div>
            <button
              onClick={() => navigate('/signin')}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-8xl mb-6">👨‍💻</div>
          <h1 className="text-6xl font-bold text-white mb-4">About Developers</h1>
          <p className="text-xl text-gray-300 mb-8">
            Meet the team behind Student Activity Hub
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-2xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Mission</h2>
          <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto">
            We created this platform to streamline student activities and make it easier for students 
            to discover, participate, and engage with various clubs and organizations on campus. 
            Our goal is to foster a more connected and vibrant campus community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-xl p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">🎯 Vision</h3>
            <p className="text-gray-700">
              To create a comprehensive digital ecosystem that empowers students to explore their interests, 
              develop new skills, and build lasting connections through campus activities.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-xl p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">💻 Technology</h3>
            <p className="text-gray-700">
              Built with modern web technologies including React, TailwindCSS, and Node.js to ensure 
              a fast, responsive, and user-friendly experience across all devices.
            </p>
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl shadow-2xl p-8 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">Get In Touch</h3>
          <p className="text-lg text-gray-200 mb-6">
            Have questions or suggestions? We'd love to hear from you!
          </p>
          <div className="flex justify-center space-x-4">
            <a href="mailto:dev@studenthub.edu.com" className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              📧 Email Us
            </a>
            <a href="#" className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              💬 Feedback
            </a>
          </div>
        </div>
      </section>

      {/* Back Button */}
      <div className="text-center py-12">
        <button
          onClick={() => navigate('/')}
          className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
        >
          ← Back to Home
        </button>
      </div>
    </div>
  );
};

export default About;
