import React, { useState } from 'react';
import './SalesReport.css';
import logo from './assets/logo.png';
import user from './assets/user.png';
import dashboard from './assets/dashboard.png';
import registration from './assets/registration.png';
import plan from './assets/plan.png';
import videos from './assets/video.png';
import report from './assets/report.png';

function SalesReport() {
  const [dateRange, setDateRange] = useState({
    fromDate: '',
    toDate: '',
    total: ''
  });

  const [filterOptions, setFilterOptions] = useState({
    menuName: '',
    memberID: '',
    monthID: ''
  });

  const [searchTerm, setSearchTerm] = useState('');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', image: dashboard },
    { id: 'profile', label: 'Main Profile', image: user },
    { id: 'registration', label: 'Registration', image: registration },
    { id: 'plan', label: 'Plan', image: plan },
    { id: 'videos', label: 'Videos', image: videos },
    { id: 'report', label: 'Report', image: report },
  ];

  const paymentData = [
    {
      id: 1,
      memberName: 'Member1',
      memberID: '2340300',
      monthID: '1 (March-W1)',
      plan: 'DEC',
      month: '10-03-2025',
      amount: '1000'
    },
    {
      id: 2,
      memberName: 'Member2',
      memberID: '2340725',
      monthID: '6 Months',
      plan: 'DEC',
      month: '10-03-2025',
      amount: '5000'
    },
    {
      id: 3,
      memberName: 'Member3',
      memberID: '2340300',
      monthID: '1 (Month-M)',
      plan: 'DEC',
      month: '10-03-2025',
      amount: '1000'
    },
    {
      id: 4,
      memberName: 'Member4',
      memberID: '2340300',
      monthID: '3 (Month-PT)',
      plan: 'DEC',
      month: '10-03-2025',
      amount: '2000'
    }
  ];

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    setDateRange(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilterOptions(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const filteredData = paymentData.filter(item =>
    item.memberName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.memberID.includes(searchTerm)
  );

  return (
    <div className="sales-report-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <img src={logo} alt="Astra Fitness" className="sidebar-logo" />
        </div>
        <nav className="sidebar-nav">
          <ul>
            {menuItems.map((item) => (
              <li key={item.id}>
                <a 
                  href={`#${item.id}`} 
                  className={item.id === 'report' ? 'active' : ''}
                >
                  <img src={item.image} alt={item.label} className="nav-icon" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="sidebar-footer">
          <a href="#logout" className="logout-link">🚪 Logout</a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="sales-main-content">
        {/* Header */}
        <div className="sales-header">
          <h1>Sales Report</h1>
          <div className="header-actions">
            <button className="feedback-btn">Feedback</button>
            <button className="icon-btn">🔔</button>
          </div>
        </div>

        {/* Content Area */}
        <div className="sales-content">
          {/* Date Filter Section */}
          <div className="date-filter-section">
            <div className="filter-group">
              <label htmlFor="fromDate">From Date</label>
              <div className="input-with-icon">
                <input
                  type="date"
                  id="fromDate"
                  name="fromDate"
                  value={dateRange.fromDate}
                  onChange={handleDateChange}
                />
                <span className="calendar-icon">📅</span>
              </div>
            </div>

            <div className="filter-group">
              <label htmlFor="toDate">To Date</label>
              <div className="input-with-icon">
                <input
                  type="date"
                  id="toDate"
                  name="toDate"
                  value={dateRange.toDate}
                  onChange={handleDateChange}
                />
                <span className="calendar-icon">📅</span>
              </div>
            </div>

            <div className="filter-group">
              <label htmlFor="total">Total</label>
              <input
                type="text"
                id="total"
                name="total"
                value={dateRange.total}
                placeholder="0"
                disabled
              />
            </div>
          </div>

          {/* Payment Details Section */}
          <div className="payment-details-section">
            <h2>Payment Details</h2>

            {/* Filter Options */}
            <div className="filter-options">
              <div className="filter-item">
                <label>Menu Name</label>
                <select
                  name="menuName"
                  value={filterOptions.menuName}
                  onChange={handleFilterChange}
                >
                  <option value="">All</option>
                  <option value="DEC">DEC</option>
                </select>
              </div>

              <div className="filter-item">
                <label>Member ID</label>
                <input
                  type="text"
                  name="memberID"
                  value={filterOptions.memberID}
                  onChange={handleFilterChange}
                  placeholder="Enter Member ID"
                />
              </div>

              <div className="filter-item">
                <label>Month ID</label>
                <input
                  type="text"
                  name="monthID"
                  value={filterOptions.monthID}
                  onChange={handleFilterChange}
                  placeholder="Enter Month ID"
                />
              </div>

              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button className="search-btn">🔍</button>
              </div>
            </div>

            {/* Payment Table */}
            <div className="table-wrapper">
              <table className="payment-table">
                <thead>
                  <tr>
                    <th>Member Name</th>
                    <th>Member ID</th>
                    <th>Month ID</th>
                    <th>Plan</th>
                    <th>Month</th>
                    <th>Date Paid</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((item) => (
                    <tr key={item.id}>
                      <td>{item.memberName}</td>
                      <td>{item.memberID}</td>
                      <td>{item.monthID}</td>
                      <td>{item.plan}</td>
                      <td>{item.month}</td>
                      <td>{item.month}</td>
                      <td>{item.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default SalesReport;