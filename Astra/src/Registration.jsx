import React, { useState } from 'react';
import './Registration.css';
import logo from './assets/logo.png';
import user from './assets/user.png';
import dashboard from './assets/dashboard.png';
import registration from './assets/registration.png';
import plan from './assets/plan.png';
import videos from './assets/video.png';
import report from './assets/report.png';

function Registration() {
  const [formData, setFormData] = useState({
    nameOfUser: '',
    emailAddress: '',
    gender: '',
    price: '',
    dateOfJoin: '',
    contactNo: ''
  });

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', image: dashboard },
    { id: 'profile', label: 'Main Profile', image: user },
    { id: 'registration', label: 'Registration', image: registration },
    { id: 'plan', label: 'Plan', image: plan },
    { id: 'videos', label: 'Videos', image: videos },
    { id: 'report', label: 'Report', image: report },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    console.log('Registration data:', formData);
    // Add your registration logic here
  };

  const handleReset = () => {
    setFormData({
      nameOfUser: '',
      emailAddress: '',
      gender: '',
      price: '',
      dateOfJoin: '',
      contactNo: ''
    });
  };

  return (
    <div className="registration-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="admin-profile">
            <div className="admin-avatar">
              <img src={user} alt="Admin" />
            </div>
            <p className="admin-name">Admin Name</p>
            <p className="admin-email">info@info.com</p>
          </div>
        </div>
        
        <nav className="sidebar-nav">
          <ul>
            {menuItems.map((item) => (
              <li key={item.id}>
                <a 
                  href={`#${item.id}`} 
                  className={item.id === 'registration' ? 'active' : ''}
                >
                  <img src={item.image} alt={item.label} className="nav-icon" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        
        <div className="sidebar-footer">
          <a href="#logout" className="logout-link">
            <span className="logout-icon">🚪</span>
            Logout
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="registration-main-content">
        {/* Header */}
        <div className="registration-header">
          <div className="logo-section">
            <img src={logo} alt="Astra Fitness" className="header-logo" />
            <div className="brand-info">
              <h1 className="brand-name">ASTRA FITNESS</h1>
              <p className="brand-subtitle">FITNESS CENTER</p>
            </div>
          </div>
          <div className="header-actions">
            <button className="feedback-btn">Feedback</button>
            <button className="notification-btn">🔔</button>
          </div>
        </div>

        {/* Registration Content */}
        <div className="registration-content">
          <h2 className="page-title">Register</h2>

          {/* Registration Form */}
          <div className="registration-form-container">
            <form onSubmit={handleRegister}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="nameOfUser">Name of User</label>
                  <input
                    type="text"
                    id="nameOfUser"
                    name="nameOfUser"
                    value={formData.nameOfUser}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="dateOfJoin">Date of Join</label>
                  <input
                    type="date"
                    id="dateOfJoin"
                    name="dateOfJoin"
                    value={formData.dateOfJoin}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="emailAddress">Email Address</label>
                  <input
                    type="email"
                    id="emailAddress"
                    name="emailAddress"
                    value={formData.emailAddress}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contactNo">Contact No.</label>
                  <input
                    type="tel"
                    id="contactNo"
                    name="contactNo"
                    value={formData.contactNo}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="gender">Gender</label>
                  <input
                    type="text"
                    id="gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    placeholder="Male/Female/Other"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="price">Price</label>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="register-btn">Register</button>
                <button type="button" className="reset-btn" onClick={handleReset}>Reset</button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Registration;