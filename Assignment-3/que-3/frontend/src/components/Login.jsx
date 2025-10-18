import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post('http://localhost:5000/login', { email, password })
      // redirect to profile with employee ID
      navigate(`/profile/${res.data._id}`)
    } catch (err) {
      alert(err.response.data)
    }
  }

  return (
    <div className="container mt-5">
      <h2>Employee Login</h2>
      <form onSubmit={handleLogin}>
        <input className="form-control mb-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input type="password" className="form-control mb-2" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button className="btn btn-primary">Login</button>
      </form>
      <Link to="/register">Register New Employee</Link>
    </div>
  )
}
