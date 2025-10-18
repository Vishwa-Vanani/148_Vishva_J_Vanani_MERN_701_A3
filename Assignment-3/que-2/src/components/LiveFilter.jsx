import React, { useState } from 'react'

export default function LiveFilter() {
  const [search, setSearch] = useState('')
  const users = ['Alice', 'Bob', 'Charlie', 'David', 'Eve']
  const filtered = users.filter((u) => u.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="container mt-4">
      <h2>Live Data Filtering</h2>
      <input
        className="form-control mb-3"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul>
        {filtered.map((u, i) => (
          <li key={i}>{u}</li>
        ))}
      </ul>
    </div>
  )
}
