import React from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import '../styles/main.css'

const Dashboard = () => {
  const navigate = useNavigate()

  const tools = [
    {
      id: 1,
      name: "Scene Director",
      description: "Transform text into cinematic scenes with multi-shot storyboards",
      icon: "🎬",
      path: "/scene-director"
    },
    {
      id: 2,
      name: "Brand Style DNA Engine",
      description: "Extract and apply brand styles from reference images",
      icon: "🎨",
      path: "/brand-dna"
    },
    {
      id: 3,
      name: "Visual Debugger (UVD)",
      description: "Analyze and refine images with professional editing tools",
      icon: "🔧",
      path: "/debugger"
    },
    {
      id: 4,
      name: "Voice-to-Scene Studio",
      description: "Convert voice descriptions into cinematic scenes",
      icon: "🎤",
      path: "/voice-studio"
    }
  ]

  const handleToolClick = (path) => {
    navigate(path)
  }

  return (
    <div className="dashboard">
      <Header />
      
      <main className="main-content">
        <div className="container">
          <div className="dashboard-hero">
            <h1>Creative Operating System</h1>
            <p className="tagline">Professional AI-powered tools for cinematic content creation</p>
          </div>

          <div className="tools-grid">
            {tools.map(tool => (
              <div key={tool.id} className="tool-card card">
                <div className="tool-icon">{tool.icon}</div>
                <h3 className="tool-name">{tool.name}</h3>
                <p className="tool-description">{tool.description}</p>
                <button 
                  className="btn btn-primary"
                  onClick={() => handleToolClick(tool.path)}
                >
                  Open {tool.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

export default Dashboard