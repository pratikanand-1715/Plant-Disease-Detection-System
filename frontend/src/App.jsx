import { useState, useEffect } from 'react'
import axios from 'axios'
import { diseaseDatabase } from './diseaseData'
import { auth } from './firebase'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import Auth from './Auth'
import './App.css'

function App() {
  // --- State Variables ---
  const [user, setUser] = useState(null)
  const [selectedFile, setSelectedFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)
  const [prediction, setPrediction] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // --- Authentication Listener ---
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
    })
    return () => unsubscribe()
  }, [])

  const handleLogout = async () => {
    await signOut(auth)
    setSelectedFile(null)
    setPreviewUrl(null)
    setPrediction(null)
    setError(null)
  }

  // --- Scanner Functions ---
  const handleFileChange = (event) => {
    const file = event.target.files[0]
    if (file) {
      setSelectedFile(file)
      setPreviewUrl(URL.createObjectURL(file))
      setPrediction(null)
      setError(null)
    }
  }

  const handleUpload = async () => {
    if (!selectedFile) {
      setError("Please select an image first.")
      return
    }

    setLoading(true)
    setError(null)

    const formData = new FormData()
    formData.append('file', selectedFile)

    try {
      const response = await axios.post('http://127.0.0.1:5000/api/predict', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      setPrediction(response.data)
    } catch (err) {
      console.error(err)
      setError("Failed to connect to the server. Make sure Flask is running.")
    } finally {
      setLoading(false)
    }
  }

  const formatLabel = (label) => {
    return label.replace(/___/g, ' - ').replace(/_/g, ' ')
  }

  const getDiseaseInfo = (label) => {
    if (diseaseDatabase[label]) return diseaseDatabase[label]
    if (label.toLowerCase().includes('healthy')) return diseaseDatabase['Apple___healthy']
    return diseaseDatabase['default']
  }

  // --- RENDER 1: If user is NOT logged in ---
  if (!user) {
    return (
      <div className="app-container">
        <header className="app-header">
          <h1>LeafBot</h1>
          <p>AI-Powered Plant Disease Detection</p>
        </header>
        <Auth onLogin={() => {}} />
      </div>
    )
  }

  // --- RENDER 2: If user IS logged in ---
  return (
    <div className="app-container">
      <header className="app-header" style={{ position: 'relative' }}>
        <h1>LeafBot</h1>
        <p>AI-Powered Plant Disease Detection</p>
        <button 
          onClick={handleLogout} 
          style={{ position: 'absolute', top: '0', right: '0', padding: '8px 12px', backgroundColor: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
        >
          Logout
        </button>
      </header>
      
      <main className="main-card">
        <div className="upload-section">
          <input 
            type="file" 
            id="file-upload" 
            accept="image/*" 
            onChange={handleFileChange} 
            style={{ display: 'none' }} 
          />
          
          <label htmlFor="file-upload" className={`upload-zone ${previewUrl ? 'has-image' : ''}`}>
            {!previewUrl ? (
              <div className="upload-placeholder">
                <span className="upload-icon">📸</span>
                <span>Click to upload a leaf image</span>
              </div>
            ) : (
              <img src={previewUrl} alt="Leaf preview" className="preview-image" />
            )}
          </label>
        </div>

        {error && <div className="error-message">{error}</div>}

        <button 
          className={`analyze-btn ${loading ? 'loading' : ''}`}
          onClick={handleUpload} 
          disabled={!selectedFile || loading}
        >
          {loading ? 'Analyzing Image...' : 'Analyze Leaf'}
        </button>

        {prediction && (
          <div className="result-card">
            <div className={`result-header status-${getDiseaseInfo(prediction.disease_label).status}`}>
              Diagnosis Complete
            </div>
            
            <div className="result-details">
              <div className="result-item">
                <span className="result-label">Condition:</span>
                <span className="result-value disease-name">{formatLabel(prediction.disease_label)}</span>
              </div>
              <div className="result-item">
                <span className="result-label">AI Confidence:</span>
                <span className="result-value">{(prediction.confidence * 100).toFixed(1)}%</span>
              </div>
            </div>

            <div className="remedy-section">
              <h3>About this Condition</h3>
              <p>{getDiseaseInfo(prediction.disease_label).description}</p>
              
              <h3>Recommended Actions</h3>
              <ul>
                {getDiseaseInfo(prediction.disease_label).remedies.map((remedy, index) => (
                  <li key={index}>{remedy}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App