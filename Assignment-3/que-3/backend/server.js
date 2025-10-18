const express = require('express')
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect('mongodb://127.0.0.1:27017/employeeDB', { useNewUrlParser: true, useUnifiedTopology: true })

// Employee schema
const employeeSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  position: String
})
const Employee = mongoose.model('Employee', employeeSchema)

// Leave schema
const leaveSchema = new mongoose.Schema({
  employeeId: mongoose.Schema.Types.ObjectId,
  date: Date,
  reason: String,
  granted: { type: Boolean, default: false }
})
const Leave = mongoose.model('Leave', leaveSchema)

// Register
app.post('/register', async (req, res) => {
  const { name, email, password, position } = req.body
  const exists = await Employee.findOne({ email })
  if (exists) return res.status(400).send('Email already registered')
  const hashed = await bcrypt.hash(password, 10)
  const emp = new Employee({ name, email, password: hashed, position })
  await emp.save()
  res.json({ message: 'Registered successfully' })
})

// Login
app.post('/login', async (req, res) => {
  const { email, password } = req.body
  const emp = await Employee.findOne({ email })
  if (!emp) return res.status(400).send('Invalid credentials')
  const valid = await bcrypt.compare(password, emp.password)
  if (!valid) return res.status(400).send('Invalid credentials')
  res.json({ _id: emp._id, name: emp.name, email: emp.email, position: emp.position })
})

// Profile
app.get('/profile/:id', async (req, res) => {
  const emp = await Employee.findById(req.params.id).select('-password')
  res.json(emp)
})

// Leave
app.post('/leaves', async (req, res) => {
  const leave = new Leave(req.body)
  await leave.save()
  res.json(leave)
})
app.get('/leaves/:employeeId', async (req, res) => {
  const leaves = await Leave.find({ employeeId: req.params.employeeId })
  res.json(leaves)
})

app.listen(5000, () => console.log('Server running on http://localhost:5000'))
