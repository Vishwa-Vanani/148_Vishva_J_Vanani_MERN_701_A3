// backend/server.js
const express = require('express')
const cors = require('cors')
const app = express()
app.use(cors())
app.use(express.json())

let users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' }
]

// Read - GET all users
app.get('/users', (req, res) => {
  res.json(users)
})

// Create - POST user
app.post('/users', (req, res) => {
  const newUser = { id: Date.now(), name: req.body.name }
  users.push(newUser)
  res.json(newUser)
})

// Update - PUT user
app.put('/users/:id', (req, res) => {
  const id = parseInt(req.params.id)
  users = users.map(u => (u.id === id ? { ...u, name: req.body.name } : u))
  res.json({ success: true })
})

// Delete - DELETE user
app.delete('/users/:id', (req, res) => {
  const id = parseInt(req.params.id)
  users = users.filter(u => u.id !== id)
  res.json({ success: true })
})

// Start server
app.listen(5000, () => console.log('✅ Server running on http://localhost:5000'))
