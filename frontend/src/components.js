import React, { useState, useEffect } from 'react';

// Header Component
export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Home', 'About', 'Projects', 'Testimonials', 'Media', 'Contact'];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-black bg-opacity-95 backdrop-blur-sm' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <div className="w-10 h-10 bg-gradient-to-r from-gold to-yellow-400 rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-xl">L</span>
            </div>
            <span className="ml-3 text-white font-bold text-2xl">LuxuryEstate</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-white hover:text-gold transition-colors duration-300 relative group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <button className="hidden md:block bg-gold hover:bg-yellow-400 text-black px-6 py-3 rounded-md font-semibold transition-all duration-300 hover:scale-105">
            Enquire Now
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-700">
            <nav className="flex flex-col space-y-4 pt-4">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-white hover:text-gold transition-colors duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button className="bg-gold hover:bg-yellow-400 text-black px-6 py-3 rounded-md font-semibold transition-all duration-300 w-full">
                Enquire Now
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

// Hero Component
export const Hero = () => {
  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1556889380-6e8394ddd7ad?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZWFsJTIwZXN0YXRlfGVufDB8fHxibGFja3wxNzUyODI5ODg4fDA&ixlib=rb-4.1.0&q=85')`
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center px-6 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Luxury Spaces for
            <span className="text-gold block">Modern Living</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Experience the art of fine living with premium real estate offerings that redefine urban luxury and sophistication.
          </p>
          <button className="bg-gold hover:bg-yellow-400 text-black px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg">
            Explore Now
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

// About Component
export const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-gold font-semibold text-lg">About Us</h3>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                Crafting Excellence in Real Estate
              </h2>
            </div>
            <div className="space-y-4 text-gray-700 text-lg">
              <p>
                With decades of trust and excellence, we bring premium residential and commercial projects designed with uncompromising quality and commitment to luxury living.
              </p>
              <p>
                Our mission is to deliver luxury residences and commercial spaces that redefine urban living, blending design excellence with innovation and creating landmarks that stand the test of time.
              </p>
              <p>
                Every structure we create tells a story of architectural brilliance, where modern aesthetics meet functional design, resulting in spaces that enhance lifestyle and create lasting value.
              </p>
            </div>
            <div className="flex space-x-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-gold">30+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gold">150+</div>
                <div className="text-gray-600">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gold">50K+</div>
                <div className="text-gray-600">Happy Clients</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1602939971798-b0ac641fba87?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjByZWFsJTIwZXN0YXRlfGVufDB8fHxibGFja3wxNzUyODI5ODg4fDA&ixlib=rb-4.1.0&q=85"
              alt="Luxury Lifestyle"
              className="rounded-2xl shadow-2xl w-full h-[600px] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-gold p-6 rounded-2xl shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-black">Award</div>
                <div className="text-sm text-black">Winner 2024</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Projects Component
export const Projects = () => {
  const projects = [
    {
      id: 1,
      name: "Skyline Residences",
      location: "Bandra, Mumbai",
      image: "https://images.unsplash.com/photo-1585862435569-8a0ac1b32921?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjByZWFsJTIwZXN0YXRlfGVufDB8fHxibGFja3wxNzUyODI5ODg4fDA&ixlib=rb-4.1.0&q=85",
      type: "Residential"
    },
    {
      id: 2,
      name: "Urban Heights",
      location: "Worli, Mumbai",
      image: "https://images.unsplash.com/photo-1518106483637-3370c2448997?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmV8ZW58MHx8fGJsYWNrfDE3NTI4Mjk4OTZ8MA&ixlib=rb-4.1.0&q=85",
      type: "Commercial"
    },
    {
      id: 3,
      name: "Premium Towers",
      location: "Andheri, Mumbai",
      image: "https://images.unsplash.com/photo-1543829285-a3b7157052a7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmV8ZW58MHx8fGJsYWNrfDE3NTI4Mjk4OTZ8MA&ixlib=rb-4.1.0&q=85",
      type: "Residential"
    },
    {
      id: 4,
      name: "Luxury Office Spaces",
      location: "BKC, Mumbai",
      image: "https://images.pexels.com/photos/6809871/pexels-photo-6809871.jpeg",
      type: "Commercial"
    },
    {
      id: 5,
      name: "Elite Residences",
      location: "Juhu, Mumbai",
      image: "https://images.pexels.com/photos/3230147/pexels-photo-3230147.jpeg",
      type: "Residential"
    },
    {
      id: 6,
      name: "Corporate Plaza",
      location: "Lower Parel, Mumbai",
      image: "https://images.pexels.com/photos/4862865/pexels-photo-4862865.jpeg",
      type: "Commercial"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-gold font-semibold text-lg mb-2">Our Portfolio</h3>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Iconic Projects
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Discover our collection of architectural marvels that define luxury living and working spaces across Mumbai.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group relative overflow-hidden rounded-2xl bg-gray-900 hover:transform hover:scale-105 transition-all duration-300">
              <div className="relative h-80 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                <div className="absolute top-4 right-4">
                  <span className="bg-gold text-black px-3 py-1 rounded-full text-sm font-semibold">
                    {project.type}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{project.name}</h3>
                <p className="text-gray-400 mb-4">{project.location}</p>
                <button className="text-gold hover:text-yellow-400 font-semibold transition-colors duration-300 group-hover:underline">
                  View More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Stats Component
export const Stats = () => {
  const [counters, setCounters] = useState({
    projects: 0,
    customers: 0,
    experience: 0
  });

  useEffect(() => {
    const targets = { projects: 30, customers: 10000, experience: 20 };
    const duration = 2000;
    const steps = 50;
    const stepDuration = duration / steps;

    const intervals = Object.keys(targets).map(key => {
      const target = targets[key];
      const increment = target / steps;
      let current = 0;

      return setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(intervals[Object.keys(targets).indexOf(key)]);
        }
        setCounters(prev => ({
          ...prev,
          [key]: Math.floor(current)
        }));
      }, stepDuration);
    });

    return () => intervals.forEach(clearInterval);
  }, []);

  return (
    <section className="py-20 bg-gold">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-4">
            <div className="text-5xl md:text-6xl font-bold text-black">
              {counters.projects}+
            </div>
            <div className="text-xl font-semibold text-black">Projects Completed</div>
            <div className="text-gray-800">Luxury developments delivered with excellence</div>
          </div>
          <div className="space-y-4">
            <div className="text-5xl md:text-6xl font-bold text-black">
              {counters.customers.toLocaleString()}+
            </div>
            <div className="text-xl font-semibold text-black">Happy Customers</div>
            <div className="text-gray-800">Families and businesses we've served</div>
          </div>
          <div className="space-y-4">
            <div className="text-5xl md:text-6xl font-bold text-black">
              {counters.experience}+
            </div>
            <div className="text-xl font-semibold text-black">Years of Excellence</div>
            <div className="text-gray-800">Decades of trusted real estate expertise</div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Testimonials Component
export const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Rajesh Kumar",
      role: "Business Owner",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      text: "LuxuryEstate delivered beyond our expectations. The attention to detail and quality of construction in our new home is exceptional. Truly a premium experience."
    },
    {
      id: 2,
      name: "Priya Sharma",
      role: "Interior Designer",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b587?w=150&h=150&fit=crop&crop=face",
      text: "Working with LuxuryEstate was a seamless experience. Their team's professionalism and commitment to excellence made our dream home a reality. Highly recommended!"
    },
    {
      id: 3,
      name: "Vikram Patel",
      role: "Tech Entrepreneur",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      text: "The luxury office space we acquired through LuxuryEstate has transformed our business operations. The location and amenities are world-class. Excellent service!"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-gold font-semibold text-lg mb-2">Client Stories</h3>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Hear from our satisfied clients who have experienced the luxury and quality of our premium real estate offerings.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 px-8">
                  <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-20 h-20 rounded-full mx-auto mb-6 object-cover"
                    />
                    <blockquote className="text-lg text-gray-700 mb-6 italic">
                      "{testimonial.text}"
                    </blockquote>
                    <div>
                      <div className="font-bold text-gray-900 text-lg">{testimonial.name}</div>
                      <div className="text-gold font-semibold">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-gold hover:bg-yellow-400 text-black p-3 rounded-full transition-colors duration-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-gold hover:bg-yellow-400 text-black p-3 rounded-full transition-colors duration-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  index === currentSlide ? 'bg-gold' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// News Component
export const News = () => {
  const newsArticles = [
    {
      id: 1,
      title: "LuxuryEstate Wins Best Real Estate Developer Award 2024",
      excerpt: "Recognized for excellence in luxury residential and commercial development projects across Mumbai.",
      image: "https://images.unsplash.com/photo-1525367922492-f15fe7b709cb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmV8ZW58MHx8fGJsYWNrfDE3NTI4Mjk4OTZ8MA&ixlib=rb-4.1.0&q=85",
      date: "June 15, 2024",
      category: "Awards"
    },
    {
      id: 2,
      title: "New Luxury Project Launched in Bandra West",
      excerpt: "Introducing our latest premium residential development with world-class amenities and stunning city views.",
      image: "https://images.unsplash.com/photo-1556889380-6e8394ddd7ad?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZWFsJTIwZXN0YXRlfGVufDB8fHxibGFja3wxNzUyODI5ODg4fDA&ixlib=rb-4.1.0&q=85",
      date: "June 10, 2024",
      category: "Project Launch"
    },
    {
      id: 3,
      title: "Sustainable Living: Our Green Building Initiative",
      excerpt: "Leading the way in eco-friendly construction with innovative sustainable building practices and green technologies.",
      image: "https://images.unsplash.com/photo-1585862435569-8a0ac1b32921?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjByZWFsJTIwZXN0YXRlfGVufDB8fHxibGFja3wxNzUyODI5ODg4fDA&ixlib=rb-4.1.0&q=85",
      date: "June 5, 2024",
      category: "Sustainability"
    }
  ];

  return (
    <section id="media" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-gold font-semibold text-lg mb-2">Latest News</h3>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            News & Updates
          </h2>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Stay updated with the latest developments, project launches, and industry insights from LuxuryEstate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newsArticles.map((article) => (
            <div key={article.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-gold text-black px-3 py-1 rounded-full text-sm font-semibold">
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="text-gray-500 text-sm mb-2">{article.date}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {article.excerpt}
                </p>
                <button className="text-gold hover:text-yellow-400 font-semibold transition-colors duration-300 group-hover:underline">
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact CTA Component
export const ContactCTA = () => {
  return (
    <section id="contact" className="py-20 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-black via-gray-900 to-black opacity-90"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Looking for your
            <span className="text-gold block">dream home?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let us help you find the perfect luxury property that matches your lifestyle and aspirations. Experience the finest in real estate with LuxuryEstate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gold hover:bg-yellow-400 text-black px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105">
              Contact Us Now
            </button>
            <button className="border-2 border-gold text-gold hover:bg-gold hover:text-black px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300">
              Schedule a Visit
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer Component
export const Footer = () => {
  const quickLinks = ['Home', 'About', 'Projects', 'Testimonials', 'Media', 'Contact'];
  const socialLinks = [
    { name: 'Facebook', icon: '📘', url: '#' },
    { name: 'Twitter', icon: '🐦', url: '#' },
    { name: 'Instagram', icon: '📷', url: '#' },
    { name: 'LinkedIn', icon: '💼', url: '#' }
  ];

  return (
    <footer className="bg-black text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-r from-gold to-yellow-400 rounded-full flex items-center justify-center">
                <span className="text-black font-bold text-xl">L</span>
              </div>
              <span className="ml-3 text-white font-bold text-2xl">LuxuryEstate</span>
            </div>
            <p className="text-gray-400">
              Creating exceptional luxury living spaces that define modern elegance and sophistication.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className="text-2xl hover:text-gold transition-colors duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gold">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-gold transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gold">Contact Info</h3>
            <div className="space-y-3 text-gray-400">
              <div>
                <strong>Phone:</strong> +91 98765 43210
              </div>
              <div>
                <strong>Email:</strong> info@luxuryestate.com
              </div>
              <div>
                <strong>Address:</strong> 123 Luxury Avenue, Bandra West, Mumbai 400050
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gold">Newsletter</h3>
            <p className="text-gray-400 mb-4">
              Subscribe to get updates on new projects and exclusive offers.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 bg-gray-800 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-gold"
              />
              <button className="bg-gold hover:bg-yellow-400 text-black px-6 py-2 rounded-r-lg font-semibold transition-colors duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2024 LuxuryEstate. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </div>
    </footer>
  );
};

// Export all components
export default {
  Header,
  Hero,
  About,
  Projects,
  Stats,
  Testimonials,
  News,
  ContactCTA,
  Footer
};