import React from 'react'
import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'


const App = () => {
  return (
    <div>
      <Navbar />
      <div className='min-h-screen bg-gray-100'> 
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
