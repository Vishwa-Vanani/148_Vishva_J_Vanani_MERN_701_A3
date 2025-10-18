import React, { useState, useEffect } from 'react'

export default function DigitalClock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString())

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="container mt-4 text-center">
      <h2>Digital Clock</h2>
      <h3>{time}</h3>
    </div>
  )
}
