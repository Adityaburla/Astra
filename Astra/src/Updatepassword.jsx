import React from 'react';
import logo from './assets/logo.png';
import './UpdatePassword.css';

function UpdatePassword() {
  return (
    <div className="update-password-container">
      <div className="form-section">
        <h2>Update Password</h2>

        <div className="input-group">
          <label htmlFor="newPassword">New Password<span className="required">*</span></label>
          <input
            type="password"
            id="newPassword"
            name="newPassword"
            required
            placeholder=""
          />
        </div>

        <div className="input-group">
          <label htmlFor="confirmPassword">Re-type Password<span className="required">*</span></label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            required
            placeholder=""
          />
        </div>

        <button type="submit" className="update-btn">Update</button>
      </div>

      <div className="logo-section">
        <img src={logo} alt="Astra Fitness and Gym Logo" className="logo" />
      </div>
    </div>
  );
}

export default UpdatePassword;