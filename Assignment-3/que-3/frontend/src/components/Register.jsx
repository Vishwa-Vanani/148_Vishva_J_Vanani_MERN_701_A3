import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [position, setPosition] = useState('')
  const navigate = useNavigate()

  const handleRegister = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:5000/register', { name, email, password, position })
      alert('Registered successfully!')
      navigate('/')
    } catch (err) {
      alert(err.response.data)
    }
  }

  return (
    <div className="container mt-5">
      <h2>Register Employee</h2>
      <form onSubmit={handleRegister}>
        <input className="form-control mb-2" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required />
        <input className="form-control mb-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input type="password" className="form-control mb-2" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <input className="form-control mb-2" placeholder="Position" value={position} onChange={e=>setPosition(e.target.value)} required />
        <button className="btn btn-success">Register</button>
      </form>
    </div>
  )
}
