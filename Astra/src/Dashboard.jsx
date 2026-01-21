import React, { useState } from 'react';
import './Dashboard.css';
import logo from './assets/logo.png';
import user from './assets/user.png';
import search from './assets/search.png';
import moreVertical from './assets/more-vertical.png';
import bell from './assets/bell.png';
import dashboard from './assets/dashboard.png';
import registration from './assets/registration.png';
import plan from './assets/plan.png';
import videos from './assets/video.png';
import report from './assets/report.png';
import adminUser from './assets/admin.png';
import logoutIcon from './assets/logout.png';
import gymImage from './assets/ambitious.png.jpg';




function Dashboard() {
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const activeMembers = [
    {
      id: 1,
      name: 'Aychut Subedi',
      avatar: user,
    },
    {
      id: 2,
      name: 'Unish KC',
      avatar: user,
    },
    {
      id: 3,
      name: 'Rojan Khadka',
      avatar: user,
    },
  ];

  const coaches = [
    {
      id: 1,
      name: 'Head: Aditya Burlakoti',
      avatar: user,
    },
    {
      id: 2,
      name: 'Bishrav siwakoti',
      avatar: user,
    },
    {
      id: 3,
      name: 'Sagar Bajgain',
      avatar: user,
    },
  ];

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', Image: <img src={dashboard} alt="dashboard.png" /> },
    { id: 'profile', label: 'Main Profile', Image: <img src={user} alt="user.png" /> },
    { id: 'registration', label: 'Registration', Image: <img src={registration} alt="registration.png" /> },
    { id: 'plan', label: 'Plan', Image: <img src={plan} alt="plan.png" /> },
    { id: 'videos', label: 'Videos', Image: <img src={videos} alt="videos.png" /> },
    { id: 'report', label: 'Report', Image: <img src={report} alt="report.png" /> },
  ];

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar-main">
        {/* Admin Profile */}
        <div className="admin-profile">
          <div className="profile-avatar">
            <img src={adminUser} alt="Admin" />
          </div>
          <div className="profile-info">
            <h3>Admin Name</h3>
            <p>admin@astra.com</p>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="sidebar-nav">
          <ul>
            {menuItems.map((item) => (
              <li key={item.id}>
                <a
                  href="#"
                  className={`nav-item ${activeMenu === item.id ? 'active' : ''}`}
                  onClick={() => setActiveMenu(item.id)}
                >
                  <span className="menu-icon">{item.Image}</span>
                  <span className="menu-label">{item.label}</span>


                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Logout Button */}
        <div className="sidebar-footer">
          <button className="logout-btn">
            <img src={logoutIcon} alt="Logout" style={{ width: '20px', filter: 'invert(1)' }} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content-area">
        {/* Top Header */}
        <header className="top-header-section">
          <div className="header-left">
            <div className="logo-section">
              <img src={logo} alt="Logo" />
            </div>
          </div>
          <div className="header-right">
            <button className="feedback-btn">Feedback</button>
            <button className="notification-btn">
              <img src={bell} alt="bell.png" />
              <span className="badge">1</span>
            </button>
          </div>
        </header>

        {/* Welcome Section */}
        <section className="welcome-section">
          <div className="welcome-content">
            <h1>Step Into Astra Fitness & Gym — Where Strength Gets Built, Not Just Bench Pressed</h1>
            <p>
              This is your personal transformation hub — tuned to bring our gym, steady designed
              with cutting-edge equipment and expert coaching. Join thousands reaching their fitness
              goals, and we have helped them reach. We believe in that our you can achieve
            </p>
          </div>
          <div className="welcome-image">
            <div className="circular-image">
              <img src={gymImage} alt="Gym Activity" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
            </div>
          </div>
        </section>

        {/* Active Members and Coaches */}
        <div className="members-coaches-section">
          {/* Active Members */}
          <div className="members-column">
            <h3 className="section-header-title">Active Members</h3>
            <div className="card active-members-card">
              <div className="members-card-header">
                <div className="search-box">
                  <input type="text" placeholder="Search" />
                  <img src={search} alt="Search" className="search-icon" />
                </div>
                <div className="sort-box">
                  <span>Sort by</span> <img src={moreVertical} className="sort-icon" />
                </div>
              </div>
              <div className="table-headers">
                <span>Date paid</span>
                <span>Date Expiry</span>
                <span>Status</span>
              </div>
              <div className="members-list">
                {activeMembers.map((member) => (
                  <div key={member.id} className="member-item">
                    <img src={member.avatar} alt={member.name} className="member-avatar" />
                    <span className="member-name">{member.name}</span>
                    <button className="member-menu">
                      <img src={moreVertical} alt="Menu" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Coaches */}
          <div className="coaches-column">
            <div className="card coaches-card">
              <div className="coaches-header">
                <h3>Coaches</h3>
                <button className="coaches-menu">
                  <img src={moreVertical} alt="Menu" />
                </button>
              </div>
              <div className="coaches-list">
                {coaches.map((coach) => (
                  <div key={coach.id} className="coach-item">
                    <img src={coach.avatar} alt={coach.name} className="coach-avatar" />
                    <span className="coach-name">{coach.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;