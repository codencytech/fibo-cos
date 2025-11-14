import React, { useState } from 'react'
import Header from '../components/Header'
import realFIBOIntegration from '../utils/realFIBOIntegration'
import '../styles/main.css'

const SceneDirector = () => {
  const [sceneText, setSceneText] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [isGeneratingImage, setIsGeneratingImage] = useState(false)
  const [generatedJSON, setGeneratedJSON] = useState(null)
  const [generatedImage, setGeneratedImage] = useState(null)
  const [selectedStyle, setSelectedStyle] = useState(null)
  const [progress, setProgress] = useState('')

  const stylePresets = [
    { id: 'cinematic', name: '🎬 Cinematic', description: 'Movie-style dramatic lighting' },
    { id: 'artistic', name: '🎨 Artistic', description: 'Painterly, stylized look' },
    { id: 'social', name: '📱 Social Media', description: 'Bright, engaging content' },
    { id: 'dramatic', name: '🎭 Dramatic', description: 'High contrast, emotional' }
  ]

  const handleGenerate = async () => {
    if (!sceneText.trim()) return
    
    setIsGenerating(true)
    setGeneratedJSON(null)
    setGeneratedImage(null)
    setProgress('Initializing FIBO AI models...')

    try {
      // Use REAL FIBO integration to generate JSON from prompt
      setProgress('Generating FIBO JSON structure...')
      const fiboJSON = await realFIBOIntegration.generateFIBOJSON(sceneText, selectedStyle)
      setGeneratedJSON(fiboJSON)
      setProgress('')
      
      console.log('Real FIBO JSON Generated:', fiboJSON)
      
    } catch (error) {
      console.error('Error generating scene:', error)
      alert(`Error generating scene: ${error.message}`)
      setProgress('')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleGenerateImage = async () => {
    if (!generatedJSON) return
    
    setIsGeneratingImage(true)
    setGeneratedImage(null)
    setProgress('Generating AI image...')

    try {
      // Use REAL FIBO integration to generate image from JSON
      const imageResult = await realFIBOIntegration.generateImageFromFIBO(generatedJSON)
      setGeneratedImage(imageResult)
      setProgress('')
      
      console.log('Real AI Image generated:', imageResult)
      
    } catch (error) {
      console.error('Error generating image:', error)
      alert(`Error generating image: ${error.message}`)
      setProgress('')
    } finally {
      setIsGeneratingImage(false)
    }
  }

  const handleStyleSelect = (styleId) => {
    setSelectedStyle(styleId === selectedStyle ? null : styleId)
  }

  const copyToClipboard = () => {
    if (generatedJSON) {
      navigator.clipboard.writeText(JSON.stringify(generatedJSON, null, 2))
      alert('JSON copied to clipboard!')
    }
  }

  const clearAll = () => {
    setGeneratedJSON(null)
    setGeneratedImage(null)
    setSceneText('')
    setSelectedStyle(null)
    setProgress('')
  }

  return (
    <div className="scene-director">
      <Header />
      
      <main className="main-content">
        <div className="container">
          <div className="page-header">
            <h1>Scene Director</h1>
            <p className="tagline">Transform text into cinematic scenes with Real FIBO AI generation</p>
          </div>

          <div className="workspace">
            <div className="input-section card">
              <h3>Describe Your Scene</h3>
              <textarea
                value={sceneText}
                onChange={(e) => setSceneText(e.target.value)}
                placeholder="Example: A mysterious detective in a rain-soaked alley at night, dramatic lighting, film noir style..."
                rows="6"
                className="scene-textarea"
              />
              
              <div className="quick-styles">
                <h4>Quick Style Presets</h4>
                <div className="style-buttons">
                  {stylePresets.map(preset => (
                    <button
                      key={preset.id}
                      className={`btn-style ${selectedStyle === preset.id ? 'active' : ''}`}
                      onClick={() => handleStyleSelect(preset.id)}
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>
              </div>

              {progress && (
                <div className="progress-indicator">
                  <div className="progress-text">{progress}</div>
                  <div className="progress-bar">
                    <div className="progress-fill"></div>
                  </div>
                </div>
              )}

              <button 
                onClick={handleGenerate}
                disabled={!sceneText.trim() || isGenerating}
                className="btn btn-primary generate-btn"
              >
                {isGenerating ? 'Generating with AI...' : 'Generate Scene JSON'}
              </button>
            </div>

            <div className="output-section card">
              <h3>Real FIBO AI Output</h3>
              
              {generatedJSON ? (
                <div className="json-output">
                  <div className="output-actions">
                    <button onClick={handleGenerateImage} disabled={isGeneratingImage} className="btn btn-primary">
                      {isGeneratingImage ? 'Generating Image...' : 'Generate AI Image'}
                    </button>
                    <button onClick={copyToClipboard} className="btn">
                      Copy JSON
                    </button>
                    <button className="btn" onClick={clearAll}>
                      Clear All
                    </button>
                  </div>

                  {generatedImage && (
                    <div className="generated-image">
                      <h4>AI Generated Image</h4>
                      <img src={generatedImage.imageUrl} alt="AI Generated Scene" />
                      <div className="image-info">
                        <span>Status: {generatedImage.status}</span>
                        <span>AI: {generatedImage.generated_by || 'FIBO-AI-Real'}</span>
                        <span>Model: Stable Diffusion</span>
                      </div>
                    </div>
                  )}

                  <div className="json-preview">
                    <pre>{JSON.stringify(generatedJSON, null, 2)}</pre>
                  </div>

                  <div className="json-stats">
                    <div className="stat">
                      <strong>Shots:</strong> {generatedJSON.multi_shot?.length || 0}
                    </div>
                    <div className="stat">
                      <strong>Camera:</strong> {generatedJSON.scene?.camera?.angle} | {generatedJSON.scene?.camera?.shot_type}
                    </div>
                    <div className="stat">
                      <strong>Lighting:</strong> {generatedJSON.scene?.lighting}
                    </div>
                    <div className="stat">
                      <strong>AI Model:</strong> {generatedJSON.model || 'FIBO-AI-Real'}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="output-placeholder">
                  <p>Real FIBO JSON scene and AI-generated images will appear here</p>
                  {isGenerating && (
                    <div className="loading-spinner">
                      <div>Processing with Real FIBO AI...</div>
                      <small>Downloading and initializing AI models (first time may take longer)</small>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default SceneDirector