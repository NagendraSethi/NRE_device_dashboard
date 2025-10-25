import React, { useEffect, useState } from 'react'
import './App.css'
import DeviceTable from './components/DeviceTable'

export default function App() {
  const [devices, setDevices] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [statusFilter, setStatusFilter] = useState("")

  const fetchDevices = async () => {
    setLoading(true)
    setError(null)
    try {
      const url = statusFilter
        ? `/api/devices?status=${encodeURIComponent(statusFilter)}`
        : `/api/devices`
      const res = await fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      setDevices(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDevices()
  }, [statusFilter])

  return (
    <div className="container py-4">
      <header className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h4">Network Devices Dashboard</h1>
        <select
          className="form-select"
          style={{ width: 160 }}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All</option>
          <option value="Up">Up</option>
          <option value="Down">Down</option>
        </select>
      </header>

      {loading && <div className="alert alert-info">Loading devices...</div>}
      {error && <div className="alert alert-danger">Error: {error}</div>}

      <DeviceTable devices={devices} />

    </div>
  )
}
