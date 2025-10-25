import React from 'react'

export default function DeviceRow({ d }) {
  const getStatusStyles = () => {
    if (d.status === 'Up') {
      return {
        badge: 'bg-success bg-opacity-10 text-success border border-success border-opacity-25',
        icon: 'bi bi-check-circle-fill',
        pulse: 'status-pulse-success'
      }
    } else if (d.status === 'Down') {
      return {
        badge: 'bg-danger bg-opacity-10 text-danger border border-danger border-opacity-25',
        icon: 'bi bi-x-circle-fill',
        pulse: 'status-pulse-danger'
      }
    }
    return {
      badge: 'bg-secondary bg-opacity-10 text-secondary border border-secondary border-opacity-25',
      icon: 'bi bi-question-circle-fill',
      pulse: ''
    }
  }

  const statusStyles = getStatusStyles()

  return (
    <tr className="device-row" style={{ borderBottom: '1px solid #f1f5f9' }}>
      <td className="px-4 py-3">
        <span className="badge bg-light text-dark border" style={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>
          {d.id}
        </span>
      </td>
      <td className="px-4 py-3">
        <div className="d-flex align-items-center">
          <div className="device-icon me-3">
            <i className="bi bi-hdd-network" style={{ fontSize: '1.5rem', color: '#6366f1' }}></i>
          </div>
          <div>
            <div className="fw-semibold" style={{ color: '#1e293b', fontSize: '0.9375rem' }}>
              {d.name}
            </div>
          </div>
        </div>
      </td>
      <td className="px-4 py-3">
        <span className="badge bg-light text-dark border" style={{ fontFamily: 'monospace', fontSize: '0.875rem', fontWeight: 400 }}>
          <i className="bi bi-ethernet me-2"></i>
          {d.ip_address}
        </span>
      </td>
      <td className="px-4 py-3">
        <div className="d-flex align-items-center">
          <span className={`badge ${statusStyles.badge} px-3 py-2 d-inline-flex align-items-center`} 
                style={{ fontSize: '0.875rem', fontWeight: 600, position: 'relative' }}>
            <span className={statusStyles.pulse}></span>
            <i className={`${statusStyles.icon} me-2`}></i>
            {d.status}
          </span>
        </div>
      </td>
    </tr>
  )
}