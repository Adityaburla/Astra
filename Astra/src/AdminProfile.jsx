import React, { useState } from 'react';
import './AdminProfile.css';
import logo from './assets/logo.png';
import user from './assets/user.png';
import dashboard from './assets/dashboard.png';
import registration from './assets/registration.png';
import plan from './assets/plan.png';
import videos from './assets/video.png';
import report from './assets/report.png';
import logout from './assets/logout.png';

function AdminProfile() {
  const [adminInfo, setAdminInfo] = useState({
    username: 'Aditya Burlakoti',
    contactNo: '+97814265858',
    emailAddress: 'adityaburla@gmail.com'
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    retypePassword: ''
  });

  const [editMode, setEditMode] = useState(false);
  const [editedInfo, setEditedInfo] = useState(adminInfo);

  const handleInfoChange = (e) => {
    const { name, value } = e.target;
    setEditedInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdateProfile = () => {
    setAdminInfo(editedInfo);
    setEditMode(false);
    console.log('Profile updated:', editedInfo);
  };

  const handleChangePassword = () => {
    if (passwordData.newPassword !== passwordData.retypePassword) {
      alert('Passwords do not match!');
      return;
    }
    console.log('Password changed:', passwordData);
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      retypePassword: ''
    });
    alert('Password changed successfully!');
  };

  const handleCancel = () => {
    setEditedInfo(adminInfo);
    setEditMode(false);
  };

  return (
    <div className="admin-profile-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <img src={logo} alt="Astra Fitness" className="sidebar-logo" />
        </div>
        <nav className="sidebar-nav">
          <ul>
            <li><a href="#dashboard"><img src={dashboard} alt="dashboard.png" /> Dashboard</a></li>
            <li><a href="#profile"><img src={user} alt="user.png" /> Main Profile</a></li>
            <li><a href="#registration"><img src={registration} alt="registration.png" /> Registration</a></li>
            <li><a href="#plan"><img src={plan} alt="plan.png" /> Plan</a></li>
            <li><a href="#videos"><img src={videos} alt="videos.png" /> Videos</a></li>
            <li><a href="#report"><img src={report} alt="report.png" /> Report</a></li>

          </ul>
        </nav>
        <div className="sidebar-footer">
          <a href="#logout"><img src={logout} alt="logout.png" /></a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main-content">
        {/* Header */}
        <div className="admin-header">
          <h1>Admin Information</h1>
          <div className="header-actions">
            <input type="text" placeholder="Search..." className="search-input" />
            <div className="header-icons">
              <button className="icon-btn">🔔</button>
              <button className="icon-btn">⚙️</button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="admin-content">
          {/* Profile Card */}
          <div className="profile-card">
            <div className="profile-header">
              <div className="profile-avatar">
                <img src={user} alt="Admin Profile" />
              </div>
              <div className="profile-details">
                <h2>Username</h2>
                <p>{adminInfo.username}</p>
                <p className="contact-info">Contact no. <span>{adminInfo.contactNo}</span></p>
                <p className="email-info">Email Address</p>
                <p className="email-value">{adminInfo.emailAddress}</p>
              </div>
            </div>
          </div>

          {/* Admin Information Form */}
          <div className="admin-info-form">
            <h3>Update Profile</h3>
            
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                name="username"
                value={editMode ? editedInfo.username : adminInfo.username}
                onChange={handleInfoChange}
                disabled={!editMode}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contactNo">Contact No.</label>
              <input
                type="text"
                id="contactNo"
                name="contactNo"
                value={editMode ? editedInfo.contactNo : adminInfo.contactNo}
                onChange={handleInfoChange}
                disabled={!editMode}
              />
            </div>

            <div className="form-group">
              <label htmlFor="emailAddress">Email Address</label>
              <input
                type="email"
                id="emailAddress"
                name="emailAddress"
                value={editMode ? editedInfo.emailAddress : adminInfo.emailAddress}
                onChange={handleInfoChange}
                disabled={!editMode}
              />
            </div>

            {editMode ? (
              <div className="button-group">
                <button className="save-btn" onClick={handleUpdateProfile}>Save</button>
                <button className="cancel-btn" onClick={handleCancel}>Cancel</button>
              </div>
            ) : (
              <button className="edit-btn" onClick={() => setEditMode(true)}>Edit</button>
            )}
          </div>

          {/* Password Change Form */}
          <div className="password-form">
            <h3>Password</h3>

            <div className="form-group">
              <label htmlFor="currentPassword">Current Password</label>
              <input
                type="password"
                id="currentPassword"
                name="currentPassword"
                value={passwordData.currentPassword}
                onChange={handlePasswordChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="newPassword">New Password</label>
              <input
                type="password"
                id="newPassword"
                name="newPassword"
                value={passwordData.newPassword}
                onChange={handlePasswordChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="retypePassword">Re-type Password</label>
              <input
                type="password"
                id="retypePassword"
                name="retypePassword"
                value={passwordData.retypePassword}
                onChange={handlePasswordChange}
              />
            </div>

            <button className="change-btn" onClick={handleChangePassword}>Change</button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminProfile;
