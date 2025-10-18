import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import App from './App'
import FunctionComponent from './components/FunctionComponent'
import ConditionalRendering from './components/ConditionalRendering'
import FormHooks from './components/FormHooks'
import DigitalClock from './components/DigitalClock'
import LiveValidation from './components/LiveValidation'
import LiveFilter from './components/LiveFilter'
import CrudFrontend from './components/CrudFrontend'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark p-3">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">React Practical</Link>
        <div className="navbar-nav">
          <Link className="nav-link" to="/function">Function</Link>
          <Link className="nav-link" to="/conditional">Conditional</Link>
          <Link className="nav-link" to="/form">Form</Link>
          <Link className="nav-link" to="/clock">Clock</Link>
          <Link className="nav-link" to="/validation">Validation</Link>
          <Link className="nav-link" to="/filter">Filter</Link>
          <Link className="nav-link" to="/crud">CRUD</Link>
        </div>
      </div>
    </nav>

    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/function" element={<FunctionComponent />} />
      <Route path="/conditional" element={<ConditionalRendering />} />
      <Route path="/form" element={<FormHooks />} />
      <Route path="/clock" element={<DigitalClock />} />
      <Route path="/validation" element={<LiveValidation />} />
      <Route path="/filter" element={<LiveFilter />} />
      <Route path="/crud" element={<CrudFrontend />} />
    </Routes>
  </BrowserRouter>
)
