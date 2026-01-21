import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './Landing.css';
import logo from './assets/logo.png';
import gymImage from './assets/ambitious.png.jpg';
import backgroundImage from './assets/background.png.jpg';
import wallpaperImage from './assets/wallpaper.png';
import user from './assets/user.png';

function Landing() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    plan: ''
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogin = () => {
    navigate('/');
  };

  const handleSignup = () => {
    navigate('/signup');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSignup();
  };

  const coaches = [
    { id: 1, name: 'Aditya Burlakoti', role: 'Head Trainer', image: user },
    { id: 2, name: 'Bishrav Siwakoti', role: 'Strength Coach', image: user },
    { id: 3, name: 'Sagar Bajgain', role: 'Cardio Specialist', image: user },
    { id: 4, name: 'John Martinez', role: 'Yoga Instructor', image: user }
  ];

  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className={`landing-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-logo">
            <img src={logo} alt="Astra Fitness & Gym" />
          </div>
          <nav className="nav-menu">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#trainers">Trainers</a>
            <a href="#contact">Contact</a>
          </nav>
          <button onClick={handleLogin} className="nav-login-btn">Login</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-background">
          <img src={gymImage} alt="Gym Interior" className="hero-bg-image" />
          <div className="hero-overlay"></div>
          <div className="hero-depth-blur"></div>
        </div>
        <div className="hero-content">
          <h1 className="hero-title">Transform Your Body, Transform Your Life</h1>
          <p className="hero-subtitle">Premium fitness facility with cutting-edge equipment and expert trainers</p>
          <div className="hero-buttons">
            <button onClick={handleSignup} className="hero-cta-primary">Get Started</button>
            <button onClick={() => document.getElementById('register').scrollIntoView({ behavior: 'smooth' })} className="hero-cta-secondary">Learn More</button>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="about-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">About Us</h2>
            <p className="section-description">Astra Fitness & Gym - Where excellence meets dedication</p>
          </div>
          <div className="about-cards">
            <div className="about-card">
              <div className="card-glow"></div>
              <h3>Our Mission</h3>
              <p>To empower individuals to achieve their fitness goals through personalized training, state-of-the-art equipment, and unwavering support.</p>
            </div>
            <div className="about-card">
              <div className="card-glow"></div>
              <h3>Our Vision</h3>
              <p>To be the leading fitness destination, inspiring transformation and fostering a community of health and wellness enthusiasts.</p>
            </div>
            <div className="about-card">
              <div className="card-glow"></div>
              <h3>Our Values</h3>
              <p>Excellence, integrity, and dedication define everything we do. Your success is our commitment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section id="services" className="services-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">What We Offer</h2>
            <p className="section-description">Comprehensive fitness solutions tailored to your needs</p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">💪</div>
              <h3>Personal Training</h3>
              <p>One-on-one sessions with certified trainers to maximize your results</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🏃</div>
              <h3>Fitness Classes</h3>
              <p>Group classes including HIIT, yoga, pilates, and more</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🥗</div>
              <h3>Nutrition Plans</h3>
              <p>Customized meal plans designed by certified nutritionists</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🏋️</div>
              <h3>Equipment Training</h3>
              <p>Access to premium gym equipment and professional guidance</p>
            </div>
            <div className="service-card">
              <div className="service-icon">📊</div>
              <h3>Progress Tracking</h3>
              <p>Monitor your fitness journey with detailed analytics</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🌟</div>
              <h3>Premium Facilities</h3>
              <p>Luxury amenities including spa, sauna, and recovery zones</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery/Videos Section */}
      <section className="gallery-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Gym Videos & Gallery</h2>
            <p className="section-description">Experience our world-class facility</p>
          </div>
          <div className="gallery-grid">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
              <div key={item} className="gallery-item">
                <div className="gallery-thumbnail">
                  <img src={gymImage} alt={`Gallery ${item}`} />
                  <div className="gallery-overlay">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2"/>
                      <path d="M10 8L16 12L10 16V8Z" fill="white"/>
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Coaches Section */}
      <section id="trainers" className="coaches-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Our Coaches</h2>
            <p className="section-description">Meet our expert team of certified trainers</p>
          </div>
          <div className="coaches-grid">
            {coaches.map((coach) => (
              <div key={coach.id} className="coach-card">
                <div className="coach-avatar">
                  <img src={coach.image} alt={coach.name} />
                </div>
                <h3 className="coach-name">{coach.name}</h3>
                <p className="coach-role">{coach.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Register/Sign-Up Section */}
      <section id="register" className="register-section">
        <div className="section-container">
          <div className="register-content">
            <div className="register-info">
              <h2 className="register-title">Start Your Fitness Journey Today</h2>
              <p className="register-description">Join thousands of members who have transformed their lives. Sign up now and get your first week free!</p>
              <ul className="register-benefits">
                <li>✓ Free consultation with certified trainers</li>
                <li>✓ Access to all facilities and equipment</li>
                <li>✓ Personalized fitness assessment</li>
                <li>✓ Flexible membership plans</li>
              </ul>
            </div>
            <form className="register-form" onSubmit={handleSubmit}>
              <h3>Register Now</h3>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter your phone number"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="plan">Select Plan</label>
                <select
                  id="plan"
                  name="plan"
                  value={formData.plan}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Choose a plan</option>
                  <option value="basic">Basic - $49/month</option>
                  <option value="premium">Premium - $79/month</option>
                  <option value="elite">Elite - $99/month</option>
                </select>
              </div>
              <button type="submit" className="register-submit-btn">Sign Up Now</button>
              <p className="register-footer-text">Already have an account? <button type="button" onClick={handleLogin} className="register-login-link">Login</button></p>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="landing-footer">
        <div className="footer-container">
          <div className="footer-content">
            <div className="footer-brand">
              <img src={logo} alt="Astra Fitness & Gym" />
              <p>Transform your body, transform your life. Join Astra Fitness today.</p>
            </div>
            <div className="footer-links">
              <div className="footer-column">
                <h4>Quick Links</h4>
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#services">Services</a>
                <a href="#trainers">Trainers</a>
              </div>
              <div className="footer-column">
                <h4>Contact</h4>
                <p>123 Fitness Street</p>
                <p>City, State 12345</p>
                <p>Phone: (555) 123-4567</p>
                <p>Email: info@astrafitness.com</p>
              </div>
              <div className="footer-column">
                <h4>Follow Us</h4>
                <div className="footer-social">
                  <a href="#facebook">Facebook</a>
                  <a href="#instagram">Instagram</a>
                  <a href="#twitter">Twitter</a>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2024 Astra Fitness & Gym. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
