import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import '../styles/main.css'

const Header = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const isDashboard = location.pathname === '/'

  return (
    <header className="app-header">
      <div className="container header-content">
        <div className="header-left">
          <h1 className="logo" onClick={() => navigate('/')} style={{cursor: 'pointer'}}>
            FIBO-COS
          </h1>
          {!isDashboard && (
            <button 
              className="btn-back"
              onClick={() => navigate('/')}
            >
              ← Back to Dashboard
            </button>
          )}
        </div>
        
        <nav className="header-nav">
          <button 
            className="btn-nav"
            onClick={() => navigate('/scene-director')}
          >
            🎬 Scene Director
          </button>
          <button 
            className="btn-nav"
            onClick={() => navigate('/brand-dna')}
          >
            🎨 Brand DNA
          </button>
          {/* We'll add more nav buttons as we build other modules */}
        </nav>
      </div>
    </header>
  )
}

export default Header