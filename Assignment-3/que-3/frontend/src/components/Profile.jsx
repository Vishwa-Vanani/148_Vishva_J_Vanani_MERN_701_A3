import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Profile() {
  const { id } = useParams()           // employee ID from login
  const [profile, setProfile] = useState({})
  const navigate = useNavigate()

  useEffect(() => {
    axios.get(`http://localhost:5000/profile/${id}`)
      .then(res => setProfile(res.data))
      .catch(err => {
        alert('Error fetching profile')
        navigate('/')
      })
  }, [])

  const handleLogout = () => {
    navigate('/')
  }

  return (
    <div className="container mt-4">
      <h2>Employee Profile</h2>
      <p><b>Name:</b> {profile.name}</p>
      <p><b>Email:</b> {profile.email}</p>
      <p><b>Position:</b> {profile.position}</p>

      <button className="btn btn-secondary" onClick={() => navigate(`/leaves/${id}`)}>Apply Leaves</button>
      <button className="btn btn-danger ms-2" onClick={handleLogout}>Logout</button>
    </div>
  )
}
