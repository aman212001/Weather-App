import React from 'react'
import './App.css'
import { Dashboard } from './pages/Dashboard'
import { Routes, Route } from 'react-router-dom'

function App() {

  return (
    <React.Fragment>
      {/* Routes for application */}
      <Routes>
        <Route
          path='/'
          element={
            <Dashboard />
          }
        />
      </Routes>
    </React.Fragment>
  )
}

export default App
