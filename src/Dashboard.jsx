import { useState, useEffect } from 'react'
import './Dashboard.css'

function Dashboard() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [cityFilter, setCityFilter] = useState('')
  const [clock, setClock] = useState('')
  const [lastRefreshed, setLastRefreshed] = useState(null)
  const [fetchCount, setFetchCount] = useState(0)

  useEffect(() => {
    function tick() {
      const now = new Date()
      const hours = String(now.getHours()).padStart(2, '0')
      const minutes = String(now.getMinutes()).padStart(2, '0')
      const seconds = String(now.getSeconds()).padStart(2, '0')
      setClock(`${hours}:${minutes}:${seconds}`)
    }

    tick()
    const timerId = setInterval(tick, 1000)

    return () => {
      clearInterval(timerId)
    }
  }, [])

  useEffect(() => {
    let isMounted = true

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
        if (isMounted) {
          setEmployees(data)
          setLoading(false)
          setLastRefreshed(new Date())
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message)
          setLoading(false)
        }
      })

    return () => {
      isMounted = false
    }
  }, [fetchCount])

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'r' || e.key === 'R') {
        setFetchCount((prev) => prev + 1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  function handleRefresh() {
    setFetchCount((prev) => prev + 1)
  }

  function formatTime(date) {
    if (!date) return '-'
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')
    const seconds = String(date.getSeconds()).padStart(2, '0')
    return `${hours}:${minutes}:${seconds}`
  }

  const cities = employees.map((emp) => emp.address.city)
  const uniqueCities = [...new Set(cities)].sort()

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch = emp.name.toLowerCase().includes(search.toLowerCase())
    const matchesCity = cityFilter === '' || emp.address.city === cityFilter
    return matchesSearch && matchesCity
  })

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

    if (filteredEmployees.length === 0) {
      return (
        <tr>
          <td colSpan="6" className="empty-row">No employees match your search.</td>
        </tr>
      )
    }

    return filteredEmployees.map((emp) => (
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
          <span className="clock">{clock}</span>
          <button
            className="refresh-btn"
            onClick={handleRefresh}
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>
      </header>

      <div className="stats-bar">
        <div className="stat-card">
          <span className="stat-label">Total Employees</span>
          <span className="stat-value">{employees.length}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Showing</span>
          <span className="stat-value">{filteredEmployees.length}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Last Refreshed</span>
          <span className="stat-value">{formatTime(lastRefreshed)}</span>
        </div>
      </div>

      <div className="controls">
        <input
          type="text"
          className="search-input"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="filter-select"
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
        >
          <option value="">All Cities</option>
          {uniqueCities.map((city) => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>

      <p className="keyboard-hint">Press R to refresh data</p>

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
