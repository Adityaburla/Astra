import React, { useState } from 'react';
import './Activemember.css';
import logo from './assets/logo.png';
import user from './assets/user.png';
import adminUser from './assets/admin.png';
import search from './assets/search.png';
import bell from './assets/bell.png';
import dashboard from './assets/dashboard.png';
import registration from './assets/registration.png';
import plan from './assets/plan.png';
import videos from './assets/video.png';
import report from './assets/report.png';
import logoutIcon from './assets/logout.png';

const ActiveMember = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  // Mock data for gym members
  const members = [
    { id: 1, name: 'Sagar Bajgain', enrolled: 'Dec 1', expire: 'May 01' },
    { id: 2, name: 'Rojon Khadka', enrolled: 'Dec 3', expire: 'April 03' },
    { id: 3, name: 'Unish KC', enrolled: 'Dec 5', expire: 'March 05' },
    { id: 4, name: 'Ayeshu Subedi', enrolled: 'Dec 5', expire: 'March 05' },
    { id: 5, name: 'Sujan Thapa', enrolled: 'Dec 6', expire: 'March 06' },
    { id: 6, name: 'Anil Sharma', enrolled: 'Dec 7', expire: 'March 07' },
    { id: 7, name: 'Bikash Gurung', enrolled: 'Dec 8', expire: 'March 08' },
    { id: 9, name: 'Esha Shrestha', enrolled: 'Dec 10', expire: 'March 10' },
  ];

  // Filter members based on search term
  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const indexOfLastMember = currentPage * itemsPerPage;
  const indexOfFirstMember = indexOfLastMember - itemsPerPage;
  const currentMembers = filteredMembers.slice(indexOfFirstMember, indexOfLastMember);
  const totalPages = Math.ceil(filteredMembers.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: dashboard },
    { id: 'profile', label: 'Admin Profile', icon: user },
    { id: 'registration', label: 'Registration', icon: registration },
    { id: 'plan', label: 'Plan', icon: plan },
    { id: 'videos', label: 'Videos', icon: videos },
    { id: 'view_members', label: 'View Members', icon: user, active: true }, // Reused user icon or need specific? using user for now as placeholder or specific view members icon if avail
    { id: 'report', label: 'Report', icon: report },
  ];

  return (
    <div className="app">
      {/* Sidebar */}
      <div className="sidebar">
        {/* Admin Profile */}
        <div className="admin-profile">
          <div className="admin-avatar">
            <img src={adminUser} alt="Admin" className="admin-img-circle" />
          </div>
          <h3 className="admin-name">Admin Name</h3>
          <p className="admin-email">admin@astra.com</p>
        </div>

        {/* Navigation */}
        <nav className="navigation">
          <ul>
            {menuItems.map(item => (
              <li key={item.id} className={`nav-item ${item.active ? 'active' : ''}`}>
                <img src={item.icon} alt={item.label} className="nav-icon-img" />
                {item.label}
              </li>
            ))}
          </ul>
        </nav>

        {/* Logout */}
        <div className="logout-section">
          <button className="logout-button">
            <img src={logoutIcon} alt="Logout" className="logout-icon-img" />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <div className="header">
          <div className="logo-section">
            <img src={logo} alt="Logo" className="logo" />
            {/* Logo text removed if logo image contains text, otherwise keep. Assuming logo image has text based on previous files, but keeping structure if needed. */}
          </div>
          <div className="header-actions">
            <button className="feedback-button">Feedback</button>
            <button className="notification-button">
              <img src={bell} alt="Notification" className="notification-icon-img" />
            </button>
          </div>
        </div>

        {/* Page Title */}
        <h2 className="page-title">Active Members</h2>

        {/* Members Card */}
        <div className="members-card">
          <div className="members-header">
            <h3 className="members-title">Gym Members</h3>
            <div className="members-controls">
              <div className="show-units">
                <span>Show Units</span>
                <select
                  value={itemsPerPage}
                  onChange={(e) => setItemsPerPage(Number(e.target.value))}
                  className="units-select"
                >
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                </select>
              </div>
              <div className="search-container">
                <input
                  type="text"
                  placeholder="Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                <img src={search} alt="Search" className="search-icon" />
              </div>
            </div>
          </div>

          {/* Members Table */}
          <div className="table-container">
            <table className="members-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Member Name</th>
                  <th>Date Enrolled</th>
                  <th>Date Expire</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentMembers.map((member, index) => (
                  <tr key={member.id}>
                    <td>{indexOfFirstMember + index + 1}</td>
                    <td>Member {member.id}</td>
                    <td>{member.name}</td>
                    <td>{member.enrolled}</td>
                    <td>{member.expire}</td>
                    <td>
                      <button className="edit-button">
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="pagination">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`pagination-button ${currentPage === 1 ? 'disabled' : ''}`}
            >
              ← Previous
            </button>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`pagination-button ${currentPage === totalPages ? 'disabled' : ''}`}
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActiveMember;