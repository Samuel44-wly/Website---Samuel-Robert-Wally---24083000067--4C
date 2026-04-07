import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [backendStatus, setBackendStatus] = useState<string>('Loading...')

  useEffect(() => {
    // In dev, Vite proxies to backend, or we call the backend directly
    fetch('http://localhost:8080/')
      .then((res) => res.json())
      .then((data) => {
        setBackendStatus(`Backend: ${data.status}, DB: ${data.database}`)
      })
      .catch((err) => {
        setBackendStatus('Error connecting to backend')
        console.error(err)
      })
  }, [])

  return (
    <div className="card">
      <h1>Vite + React</h1>
      <p>
        Status: <strong>{backendStatus}</strong>
      </p>
    </div>
  )
}

export default App
