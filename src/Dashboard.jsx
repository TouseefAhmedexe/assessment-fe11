import './Dashboard.css'

function Dashboard() {
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Employee Dashboard</h1>
        <div className="header-right">
          <span className="clock">--:--:--</span>
          <button className="refresh-btn">Refresh</button>
        </div>
      </header>

      <div className="stats-bar">
        <div className="stat-card">
          <span className="stat-label">Total Employees</span>
          <span className="stat-value">-</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Showing</span>
          <span className="stat-value">-</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Last Refreshed</span>
          <span className="stat-value">-</span>
        </div>
      </div>

      <div className="controls">
        <input
          type="text"
          className="search-input"
          placeholder="Search by name..."
        />
        <select className="filter-select">
          <option value="">All Departments</option>
        </select>
      </div>

      <div className="table-wrapper">
        <table className="employee-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Username</th>
              <th>Email</th>
              <th>Company</th>
              <th>City</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan="6" className="empty-row">No data loaded.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Dashboard
