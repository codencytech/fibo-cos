import React, { useState } from 'react'
import Header from '../components/Header'
import realFIBOIntegration from '../utils/realFIBOIntegration'
import '../styles/main.css'

const BrandDNA = () => {
  const [uploadedImages, setUploadedImages] = useState([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [brandStyle, setBrandStyle] = useState(null)
  const [brandName, setBrandName] = useState('')
  const [progress, setProgress] = useState('')

  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files)
    if (files.length > 5) {
      alert('Please upload maximum 5 images')
      return
    }
    
    const newImages = files.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      name: file.name
    }))
    
    setUploadedImages(prev => [...prev, ...newImages].slice(0, 5))
  }

  const removeImage = (index) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index))
  }

  const analyzeBrandStyle = async () => {
    if (uploadedImages.length === 0) {
      alert('Please upload at least one brand reference image')
      return
    }

    setIsAnalyzing(true)
    setProgress('Initializing AI models...')
    
    try {
      // Use REAL FIBO integration to analyze images
      setProgress('Analyzing images with AI...')
      const analyzedStyle = await realFIBOIntegration.analyzeBrandImages(uploadedImages)
      
      // Update brand name if provided
      if (brandName.trim()) {
        analyzedStyle.brand_name = brandName
      }
      
      setBrandStyle(analyzedStyle)
      setProgress('')
      console.log('Real Brand Style Analyzed:', analyzedStyle)
      
    } catch (error) {
      console.error('Error analyzing brand style:', error)
      alert(`Error analyzing images: ${error.message}`)
      setProgress('')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const saveBrandStyle = () => {
    if (brandStyle) {
      const dataStr = JSON.stringify(brandStyle, null, 2)
      const dataBlob = new Blob([dataStr], { type: 'application/json' })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${brandStyle.brand_name.replace(/\s+/g, '_')}_style.json`
      link.click()
    }
  }

  const applyToSceneDirector = () => {
    if (brandStyle) {
      // Store brand style for use in Scene Director
      localStorage.setItem('currentBrandStyle', JSON.stringify(brandStyle))
      alert(`Brand style "${brandStyle.brand_name}" saved! You can now use it in Scene Director.`)
    }
  }

  const clearAll = () => {
    setUploadedImages([])
    setBrandStyle(null)
    setBrandName('')
    setProgress('')
  }

  return (
    <div className="brand-dna">
      <Header />
      
      <main className="main-content">
        <div className="container">
          <div className="page-header">
            <h1>Brand Style DNA Engine</h1>
            <p className="tagline">Extract and apply brand visual identity using Real FIBO AI analysis</p>
          </div>

          <div className="brand-workspace">
            <div className="upload-section card">
              <h3>Upload Brand Reference Images</h3>
              <p className="section-description">Upload 3-5 images that represent your brand's visual style</p>
              
              <div className="brand-name-input">
                <label>Brand Name (Optional)</label>
                <input
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="Enter your brand name..."
                  className="text-input"
                />
              </div>

              <div className="upload-area">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="file-input"
                  id="brand-images"
                />
                <label htmlFor="brand-images" className="upload-label">
                  <div className="upload-icon">📁</div>
                  <p>Click to upload brand images</p>
                  <small>Maximum 5 images • PNG, JPG, WebP</small>
                </label>
              </div>

              {uploadedImages.length > 0 && (
                <div className="uploaded-images">
                  <h4>Uploaded Images ({uploadedImages.length}/5)</h4>
                  <div className="image-grid">
                    {uploadedImages.map((image, index) => (
                      <div key={index} className="image-item">
                        <img src={image.preview} alt={`Brand reference ${index + 1}`} />
                        <button 
                          onClick={() => removeImage(index)}
                          className="remove-btn"
                        >
                          ×
                        </button>
                        <span className="image-name">{image.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {progress && (
                <div className="progress-indicator">
                  <div className="progress-text">{progress}</div>
                  <div className="progress-bar">
                    <div className="progress-fill"></div>
                  </div>
                </div>
              )}

              <div className="action-buttons">
                <button
                  onClick={analyzeBrandStyle}
                  disabled={uploadedImages.length === 0 || isAnalyzing}
                  className="btn btn-primary analyze-btn"
                >
                  {isAnalyzing ? 'Analyzing with AI...' : 'Extract Brand DNA'}
                </button>
                <button
                  onClick={clearAll}
                  className="btn clear-btn"
                >
                  Clear All
                </button>
              </div>
            </div>

            <div className="results-section card">
              <h3>Real FIBO AI Brand Analysis</h3>
              
              {brandStyle ? (
                <div className="brand-profile">
                  <div className="profile-header">
                    <h4>{brandStyle.brand_name}</h4>
                    <div className="profile-actions">
                      <button onClick={saveBrandStyle} className="btn btn-primary">
                        Export JSON
                      </button>
                      <button onClick={applyToSceneDirector} className="btn">
                        Use in Scene Director
                      </button>
                    </div>
                  </div>

                  <div className="ai-badge">
                    🧠 Analyzed with Real FIBO AI
                  </div>

                  <div className="style-details">
                    <div className="detail-group">
                      <h5>Color Palette</h5>
                      <div className="color-palette">
                        {brandStyle.color_palette.map((color, index) => (
                          <div
                            key={index}
                            className="color-swatch"
                            style={{ backgroundColor: color }}
                            title={color}
                          >
                            <span className="color-hex">{color}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="detail-group">
                      <h5>Lighting Profile</h5>
                      <div className="lighting-info">
                        <span><strong>Type:</strong> {brandStyle.lighting_profile.type}</span>
                        <span><strong>Contrast:</strong> {brandStyle.lighting_profile.contrast}</span>
                        <span><strong>Temperature:</strong> {brandStyle.lighting_profile.temperature}</span>
                        <span><strong>Shadows:</strong> {brandStyle.lighting_profile.shadows}</span>
                      </div>
                    </div>

                    <div className="detail-group">
                      <h5>Composition Style</h5>
                      <div className="composition-info">
                        {Object.entries(brandStyle.composition_style).map(([key, value]) => (
                          <span key={key}><strong>{key}:</strong> {value.toString()}</span>
                        ))}
                      </div>
                    </div>

                    {brandStyle.brand_attributes && (
                      <div className="detail-group">
                        <h5>Brand Attributes</h5>
                        <div className="attributes-list">
                          {brandStyle.brand_attributes.map((attr, index) => (
                            <span key={index} className="attribute-tag">{attr}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="model-info">
                      <strong>AI Model:</strong> {brandStyle.analyzed_by} • <strong>Source:</strong> {brandStyle.analysis_source}
                    </div>

                    <div className="json-preview">
                      <pre>{JSON.stringify(brandStyle, null, 2)}</pre>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="results-placeholder">
                  <p>Upload brand images and click "Extract Brand DNA" to see Real FIBO AI analysis results</p>
                  {isAnalyzing && (
                    <div className="loading-spinner">
                      <div>Analyzing with Real FIBO AI...</div>
                      <small>Downloading AI models and processing images (first time may take longer)</small>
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

export default BrandDNA