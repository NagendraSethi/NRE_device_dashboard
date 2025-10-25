import React from 'react'
import DeviceRow from './DeviceRow'

export default function DeviceTable({ devices }) {
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <table className="table table-hover mb-0">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>IP Address</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {devices.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center">No devices found</td>
              </tr>
            ) : (
              devices.map((d) => <DeviceRow key={d.id} d={d} />)
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}