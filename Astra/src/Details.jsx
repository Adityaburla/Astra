import React, { useState } from 'react';
import logo from './assets/logo.png';
import './Details.css';

function GymDetails() {
  const [formData, setFormData] = useState({
    ownerName: '',
    gymName: '',
    location: '',
    contactNumber: '',
    openingTime: '',
    closingTime: ''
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
    console.log('Form Data:', formData);
    // Add your save logic here
  };

  return (
    <div className="gym-details-container">
      <div className="form-section">
        <h2>GYM Details</h2>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="ownerName">Owner Name<span className="required">*</span></label>
            <input 
              type="text" 
              id="ownerName" 
              name="ownerName" 
              value={formData.ownerName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="gymName">GYM Name<span className="required">*</span></label>
            <input 
              type="text" 
              id="gymName" 
              name="gymName" 
              value={formData.gymName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="location">Location<span className="required">*</span></label>
            <input 
              type="text" 
              id="location" 
              name="location" 
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="contactNumber">Contact Number<span className="required">*</span></label>
            <input 
              type="tel" 
              id="contactNumber" 
              name="contactNumber" 
              value={formData.contactNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="openingTime">Opening Time<span className="required">*</span></label>
            <input 
              type="time" 
              id="openingTime" 
              name="openingTime" 
              value={formData.openingTime}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="closingTime">Closing Time<span className="required">*</span></label>
            <input 
              type="time" 
              id="closingTime" 
              name="closingTime" 
              value={formData.closingTime}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="save-btn">Save Information</button>
        </form>
      </div>

      <div className="logo-section">
        <img src={logo} alt="Astra Fitness and Gym Logo" className="logo" />
      </div>
    </div>
  );
}

export default GymDetails;
