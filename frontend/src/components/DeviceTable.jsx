import React from 'react'
import DeviceRow from './DeviceRow'

export default function DeviceTable({ devices }) {
  return (
    <div className="device-table-container">
      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #e5e7eb' }}>
                <tr>
                  <th className="py-3 px-4" style={{ fontWeight: 600, color: '#475569', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    <i className="bi bi-hash me-2"></i>ID
                  </th>
                  <th className="py-3 px-4" style={{ fontWeight: 600, color: '#475569', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    <i className="bi bi-router-fill me-2"></i>Device Name
                  </th>
                  <th className="py-3 px-4" style={{ fontWeight: 600, color: '#475569', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    <i className="bi bi-globe me-2"></i>IP Address
                  </th>
                  <th className="py-3 px-4" style={{ fontWeight: 600, color: '#475569', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    <i className="bi bi-activity me-2"></i>Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {devices.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center py-5">
                      <div className="empty-state">
                        <i className="bi bi-inbox display-1 text-muted mb-3"></i>
                        <p className="text-muted mb-0">No devices found</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  devices.map((d) => <DeviceRow key={d.id} d={d} />)
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}