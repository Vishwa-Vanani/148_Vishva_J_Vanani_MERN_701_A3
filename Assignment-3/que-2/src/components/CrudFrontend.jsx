import React, { useState, useEffect } from 'react'

export default function CrudFrontend() {
  const [users, setUsers] = useState([])
  const [name, setName] = useState('')
  const [editId, setEditId] = useState(null)

  // Fetch users from API
  const getUsers = async () => {
    const res = await fetch('http://localhost:5000/users')
    const data = await res.json()
    setUsers(data)
  }

  useEffect(() => {
    getUsers()
  }, [])

  // Add or Update user
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (editId) {
      // Update
      await fetch(`http://localhost:5000/users/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      })
      setEditId(null)
    } else {
      // Create
      await fetch('http://localhost:5000/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      })
    }

    setName('')
    getUsers()
  }

  // Delete user
  const deleteUser = async (id) => {
    await fetch(`http://localhost:5000/users/${id}`, { method: 'DELETE' })
    getUsers()
  }

  // Edit user (load name in input)
  const editUser = (user) => {
    setEditId(user.id)
    setName(user.name)
  }

  return (
    <div className="container mt-4">
      <h2>CRUD Frontend (Express API)</h2>

      <form onSubmit={handleSubmit} className="mb-3">
        <input
          className="form-control mb-2"
          placeholder="Enter user name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button className="btn btn-primary">
          {editId ? 'Update User' : 'Add User'}
        </button>
      </form>

      <ul className="list-group">
        {users.map((u) => (
          <li
            key={u.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            {u.name}
            <div>
              <button
                onClick={() => editUser(u)}
                className="btn btn-warning btn-sm me-2"
              >
                Edit
              </button>
              <button
                onClick={() => deleteUser(u.id)}
                className="btn btn-danger btn-sm"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
