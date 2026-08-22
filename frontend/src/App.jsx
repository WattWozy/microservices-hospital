import { useState, useEffect } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

function App() {
  const [messages, setMessages] = useState([])
  const [content, setContent] = useState('')
  const [status, setStatus] = useState('Loading...')
  const [metrics, setMetrics] = useState(null)

  const loadMessages = async () => {
    try {
      const res = await fetch(`${API_URL}/api/messages`)
      const data = await res.json()
      setMessages(data)
      setStatus('Connected to backend')
    } catch (err) {
      setStatus('Cannot reach backend: ' + err.message)
    }
  }

  const loadMetrics = async () => {
    try {
      const res = await fetch('http://localhost:8081/api/stats')
      const data = await res.json()
      setMetrics(data)
    } catch (err) {
      // metrics is optional
    }
  }

  useEffect(() => {
    loadMessages()
    loadMetrics()
    const interval = setInterval(() => {
      loadMessages()
      loadMetrics()
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!content.trim()) return

    try {
      await fetch(`${API_URL}/api/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content })
      })
      setContent('')
      loadMessages()
      loadMetrics()
    } catch (err) {
      setStatus('Error creating message: ' + err.message)
    }
  }

  return (
    <div className="container">
      <h1>Microservices Demo</h1>

      <div className="card">
        <h2>Create Message (Backend + Kafka)</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Type a message..."
          />
          <button type="submit">Send → Kafka + DB</button>
        </form>
      </div>

      <div className="card">
        <h2>Messages (from PostgreSQL)</h2>
        <ul>
          {messages.length === 0 && <li>No messages yet</li>}
          {messages.map((m) => (
            <li key={m.id}>
              <strong>#{m.id}</strong> — {m.content}
              <br />
              <small>{m.createdAt}</small>
            </li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h2>Metrics Service</h2>
        {metrics ? (
          <pre>{JSON.stringify(metrics, null, 2)}</pre>
        ) : (
          <p>Metrics service not reachable yet</p>
        )}
      </div>

      <p className="status">{status}</p>
    </div>
  )
}

export default App
