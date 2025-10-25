import React from 'react'

export default function DeviceRow({ d }) {
  const badgeClass =
    d.status === 'Up'
      ? 'bg-success'
      : d.status === 'Down'
      ? 'bg-danger'
      : 'bg-secondary'

  return (
    <tr>
      <td>{d.id}</td>
      <td>{d.name}</td>
      <td>{d.ip_address}</td>
      <td>
        <span className={`badge ${badgeClass}`}>{d.status}</span>
      </td>
    </tr>
  )
}