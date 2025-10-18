import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Leaves() {
  const { id } = useParams()   // employee ID
  const [leaves, setLeaves] = useState([])
  const [date, setDate] = useState('')
  const [reason, setReason] = useState('')
  const navigate = useNavigate()

  // Fetch existing leaves
  useEffect(() => {
    axios.get(`http://localhost:5000/leaves/${id}`)
      .then(res => setLeaves(res.data))
      .catch(err => alert('Error fetching leaves'))
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    const newLeave = { employeeId: id, date, reason }
    axios.post('http://localhost:5000/leaves', newLeave)
      .then(res => setLeaves([...leaves, res.data]))
      .catch(err => alert('Error adding leave'))
    setDate(''); setReason('')
  }

  return (
    <div className="container mt-4">
      <h2>Leave Application</h2>
      <form onSubmit={handleSubmit}>
        <input type="date" className="form-control mb-2" value={date} onChange={e=>setDate(e.target.value)} required />
        <input className="form-control mb-2" placeholder="Reason" value={reason} onChange={e=>setReason(e.target.value)} required />
        <button className="btn btn-primary mb-3">Apply</button>
      </form>

      <h3>Applied Leaves</h3>
      <ul className="list-group">
        {leaves.map(l => (
          <li key={l._id} className="list-group-item">
            {l.date} - {l.reason} - {l.granted ? 'Granted ✅' : 'Pending ❌'}
          </li>
        ))}
      </ul>

      <button className="btn btn-secondary mt-3" onClick={() => navigate(`/profile/${id}`)}>Back to Profile</button>
    </div>
  )
}
