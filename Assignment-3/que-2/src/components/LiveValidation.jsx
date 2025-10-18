import React, { useState } from 'react'

export default function LiveValidation() {
  const [email, setEmail] = useState('')
  const isValid = email.includes('@') && email.includes('.')

  return (
    <div className="container mt-4">
      <h2>Live Form Validation</h2>
      <input
        type="text"
        className="form-control mb-2"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <p className={isValid ? 'text-success' : 'text-danger'}>
        {isValid ? 'Valid Email ✅' : 'Invalid Email ❌'}
      </p>
    </div>
  )
}
