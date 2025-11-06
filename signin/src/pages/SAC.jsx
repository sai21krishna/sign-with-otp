import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SAC = () => {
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
    <div className="min-h-screen bg-gradient-to-b from-yellow-600 via-yellow-500 to-orange-500">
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
          <div className="text-8xl mb-6">🏆</div>
          <h1 className="text-6xl font-bold text-white mb-4">SAC</h1>
          <h2 className="text-3xl font-semibold text-gray-900 mb-6">Student Activities Committee</h2>
          <p className="text-xl text-white mb-8">
            Showcasing student achievements and participation
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-xl p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">🎯 Our Mission</h3>
            <p className="text-gray-700">
              To foster a vibrant campus culture by organizing diverse activities that promote student engagement, leadership, and personal growth.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-xl p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">🎪 Events</h3>
            <p className="text-gray-700">
              Annual fests, cultural programs, sports competitions, workshops, and various inter-college events throughout the year.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-xl p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">🤝 Join Us</h3>
            <p className="text-gray-700">
              Become a part of SAC and contribute to making campus life more exciting and memorable for everyone.
            </p>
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

export default SAC;
