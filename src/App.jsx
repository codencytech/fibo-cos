import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import SceneDirector from './pages/SceneDirector'
import BrandDNA from './pages/BrandDNA'

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/scene-director" element={<SceneDirector />} />
          <Route path="/brand-dna" element={<BrandDNA />} />
          {/* We'll add other routes later */}
        </Routes>
      </div>
    </Router>
  )
}

export default App