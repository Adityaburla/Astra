import React, { useState } from 'react';
import logo from './assets/logo.png';
import './Forgetpassword.css';

function Forgetpassword() {
  const [formData, setFormData] = useState({
    username: '',
    email: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="forgot-password-container">
      <div className="form-section">
        <h2>Forget Password</h2>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username">Username<span className="required">*</span></label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="email">Email<span className="required">*</span></label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="send-btn">Send</button>
        </form>
      </div>

      <div className="logo-section">
        <img src={logo} alt="Astra Fitness and Gym Logo" className="logo" />
      </div>
    </div>
  );
}

export default Forgetpassword;