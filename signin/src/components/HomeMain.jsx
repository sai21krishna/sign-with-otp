import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/homemain.css';

const HomeMain = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const liveEvents = [
    {
      id: 1,
      title: '🎉 Tech Fest 2025',
      date: 'March 15-17, 2025',
      description: 'Join us for the biggest tech event of the year with workshops, competitions, and guest speakers!',
      status: 'Upcoming'
    },
    {
      id: 2,
      title: '🎭 Cultural Night',
      date: 'March 20, 2025',
      description: 'Experience an evening of music, dance, and drama performances by talented students.',
      status: 'Registration Open'
    },
    {
      id: 3,
      title: '🏆 Sports Championship',
      date: 'March 25-28, 2025',
      description: 'Inter-college sports tournament featuring cricket, football, basketball, and more!',
      status: 'Coming Soon'
    },
    {
      id: 4,
      title: '💼 Career Fair 2025',
      date: 'April 5, 2025',
      description: 'Meet top recruiters and explore career opportunities with leading companies.',
      status: 'Upcoming'
    },
    {
      id: 5,
      title: '🎨 Art Exhibition',
      date: 'April 10-12, 2025',
      description: 'Showcase of creative works by students including paintings, sculptures, and digital art.',
      status: 'Registration Open'
    }
  ];

  const activities = [
    {
      id: 'sac',
      title: 'SAC',
      subtitle: 'ACTIVITIES',
      description: 'Showcasing student achievements and participation',
      bgColor: 'bg-yellow-gradient',
      logo: '🏆',
      route: '/sac'
    },
    {
      id: 'iedc',
      title: 'IEDC',
      description: 'Innovation to bring social change and prosperity',
      bgColor: 'bg-white',
      textColor: 'card-title-dark',
      logo: '⚙️',
      route: '/iedc'
    },
    {
      id: 'ncc',
      title: 'NCC',
      description: 'A place to socialize, cooperate and participate',
      bgColor: 'bg-red-blue-gradient',
      logo: '🎖️',
      route: '/ncc'
    },
    {
      id: 'ecell',
      title: 'E-Cell',
      description: 'Promoting entrepreneurship and leadership',
      bgColor: 'bg-white',
      textColor: 'card-title-dark',
      logo: '💡',
      route: '/ecell'
    }
  ];

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % liveEvents.length);
    }, 8000); // Change slide every 4 seconds

    return () => clearInterval(interval);
  }, [liveEvents.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % liveEvents.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + liveEvents.length) % liveEvents.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <img
          src="https://images.unsplash.com/photo-1562774053-701939374585?w=1200&h=600&fit=crop"
          alt="College Building"
          className="hero-image"
        />
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Welcome to <span className="hero-title-accent">SAH</span>
            </h1>
            <p className="hero-subtitle">
              Explore, Engage, Excel
            </p>
          </div>
        </div>
      </section>

      {/* Live Event Updates Slider */}
      <section className="live-events-section">
        <div className="live-events-container">
          <div className="live-events-header">
            <span className="live-indicator">🔴 LIVE</span>
            <h3 className="live-events-title">Event Updates</h3>
          </div>
          
          <div className="slider-wrapper">
            <button className="slider-btn prev-btn" onClick={prevSlide}>
              ‹
            </button>
            
            <div className="slider-container">
              <div 
                className="slider-track"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {liveEvents.map((event) => (
                  <div key={event.id} className="event-slide">
                    <div className="event-content">
                      <span className="event-status">{event.status}</span>
                      <h4 className="event-title">{event.title}</h4>
                      <p className="event-date">📅 {event.date}</p>
                      <p className="event-description">{event.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <button className="slider-btn next-btn" onClick={nextSlide}>
              ›
            </button>
          </div>
          
          <div className="slider-dots">
            {liveEvents.map((_, index) => (
              <button
                key={index}
                className={`dot ${currentSlide === index ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section className="activities-section">
        <div className="section-header">
          <h2 className="section-title">Get Into the Activities</h2>
          <p className="section-description">Discover opportunities to grow, learn, and connect</p>
        </div>

        {/* Activities Grid */}
        <div className="activities-grid">
          {activities.map((activity) => (
            <div key={activity.id} className="activity-card">
              {/* Card Header */}
              <div className={`card-header ${activity.bgColor}`}>
                <div className="card-logo">{activity.logo}</div>
                {activity.subtitle && (
                  <p className="card-subtitle">{activity.subtitle}</p>
                )}
                <h3 className={`card-title ${activity.textColor || 'card-title-white'}`}>
                  {activity.title}
                </h3>
              </div>

              {/* Card Body */}
              <div className="card-body">
                <p className="card-description">
                  {activity.description}
                </p>
                <button
                  onClick={() => navigate(activity.route)}
                  className="visit-button"
                >
                  Visit →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Cultural Section */}
        <div className="cultural-section">
          <img
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop"
            alt="Cultural Activities"
            className="cultural-image"
          />
          <div className="cultural-info">
            <h3 className="cultural-title">Cultural Events & Festivals</h3>
            <p className="cultural-description">Experience the vibrant cultural life on campus</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomeMain;
