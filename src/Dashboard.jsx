import { useState, useEffect } from 'react'
import './Dashboard.css'

function Dashboard() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch employees.')
        }
        return res.json()
      })
      .then((data) => {
        setEmployees(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  function renderTableBody() {
    if (loading) {
      return (
        <tr>
          <td colSpan="6" className="loading-row">Loading employees...</td>
        </tr>
      )
    }

    if (error) {
      return (
        <tr>
          <td colSpan="6" className="error-row">{error}</td>
        </tr>
      )
    }

    if (employees.length === 0) {
      return (
        <tr>
          <td colSpan="6" className="empty-row">No employees found.</td>
        </tr>
      )
    }

    return employees.map((emp) => (
      <tr key={emp.id}>
        <td>{emp.id}</td>
        <td>{emp.name}</td>
        <td>{emp.username}</td>
        <td>{emp.email}</td>
        <td>{emp.company.name}</td>
        <td>{emp.address.city}</td>
      </tr>
    ))
  }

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
          <span className="stat-value">{employees.length}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Showing</span>
          <span className="stat-value">{employees.length}</span>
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
          <option value="">All Cities</option>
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
            {renderTableBody()}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Dashboard
