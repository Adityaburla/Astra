import React, { useState } from 'react';
import { Menu, Bell, User, Video, Users, BarChart3, FileText, LogOut, Edit2 } from 'lucide-react';

export default function GymAdminDashboard() {
  const [plans, setPlans] = useState([
    { id: 1, name: '1 month', validity: 1, amount: 3000 },
    { id: 2, name: '3 months', validity: 3, amount: 8000 },
    { id: 3, name: '6 months', validity: 6, amount: 15000 },
    { id: 4, name: 'Annual', validity: 12, amount: 20000 }
  ]);

  const [formData, setFormData] = useState({
    name: '',
    validity: '',
    amount: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    if (formData.name && formData.validity && formData.amount) {
      const newPlan = {
        id: plans.length + 1,
        name: formData.name,
        validity: parseInt(formData.validity),
        amount: parseInt(formData.amount)
      };
      setPlans([...plans, newPlan]);
      setFormData({ name: '', validity: '', amount: '' });
    }
  };

  const handleCancel = () => {
    setFormData({ name: '', validity: '', amount: '' });
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        {/* Logo */}
        <div className="sidebar-header">
          <div className="admin-profile">
            <div className="admin-avatar">
              <User className="avatar-icon" />
            </div>
            <h3 className="admin-name">Admin Name</h3>
            <p className="admin-email">admin@example.com</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          <a href="#" className="nav-item">
            <BarChart3 className="nav-icon" />
            Dashboard
          </a>
          <a href="#" className="nav-item">
            <User className="nav-icon" />
            Admin Profile
          </a>
          <a href="#" className="nav-item">
            <FileText className="nav-icon" />
            Registrations
          </a>
          <a href="#" className="nav-item active">
            <Menu className="nav-icon" />
            Plan
          </a>
          <a href="#" className="nav-item">
            <Video className="nav-icon" />
            Videos
          </a>
          <a href="#" className="nav-item">
            <Users className="nav-icon" />
            View Members
          </a>
          <a href="#" className="nav-item">
            <BarChart3 className="nav-icon" />
            Report
          </a>
        </nav>

        {/* Logout */}
        <div className="sidebar-footer">
          <button className="logout-btn">
            <LogOut className="nav-icon" />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-left">
            <div className="logo">
              <div className="logo-text">ASTRA FITNESS</div>
              <div className="logo-subtext">AND GYM</div>
            </div>
          </div>
          <div className="header-right">
            <button className="feedback-btn">Feedback</button>
            <button className="notification-btn">
              <Bell className="bell-icon" />
            </button>
          </div>
        </header>

        {/* Content Area */}
        <main className="content-area">
          <div className="content-wrapper">
            {/* Add Plan Section */}
            <div className="add-plan-section">
              <h2 className="section-title">Add Plan</h2>
              
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Plan Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter plan name"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Validity</label>
                  <input
                    type="number"
                    name="validity"
                    value={formData.validity}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter validity in months"
                  />
                </div>
              </div>

              <div className="form-group-full">
                <label className="form-label">Amount</label>
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="Enter amount"
                />
              </div>

              <div className="form-actions">
                <button onClick={handleCancel} className="btn btn-cancel">
                  Cancel
                </button>
                <button onClick={handleSave} className="btn btn-save">
                  Save
                </button>
              </div>
            </div>

            {/* Plans Table */}
            <div className="table-section">
              <div className="table-header">
                <div className="table-controls-left">
                  <span className="control-label">Show Entries</span>
                  <select className="control-select">
                    <option>10</option>
                    <option>25</option>
                    <option>50</option>
                  </select>
                </div>
                <div className="table-controls-right">
                  <span className="control-label">Search</span>
                  <input
                    type="text"
                    className="control-input"
                    placeholder="Search..."
                  />
                </div>
              </div>

              <table className="plans-table">
                <thead>
                  <tr>
                    <th>Plan Name</th>
                    <th>Validity</th>
                    <th>Amount</th>
                    <th>Edit</th>
                  </tr>
                </thead>
                <tbody>
                  {plans.map((plan) => (
                    <tr key={plan.id}>
                      <td>{plan.name}</td>
                      <td>{plan.validity}</td>
                      <td>{plan.amount}</td>
                      <td>
                        <button className="btn-edit">Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}