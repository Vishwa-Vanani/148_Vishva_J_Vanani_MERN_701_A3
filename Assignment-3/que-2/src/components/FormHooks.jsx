import React, { useState, useRef } from 'react'

export default function FormHooks() {
  const [name, setName] = useState('')
  const inputRef = useRef()

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Hello, ${name}! You typed using useState and useRef.`)
    inputRef.current.focus()
  }

  return (
    <div className="container mt-4">
      <h2>Form using useState & useRef</h2>
      <form onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          className="form-control mb-2"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button className="btn btn-primary">Submit</button>
      </form>
    </div>
  )
}
