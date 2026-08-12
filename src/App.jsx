import { useState } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState('')
  const [greeting, setGreeting] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const trimmed = name.trim()
    if (!trimmed || loading) return

    setGreeting('')
    setError('')
    setLoading(true)

    const ws = new WebSocket('ws://localhost:8000/ws/greet')
    let completed = false

    ws.onopen = () => {
      ws.send(JSON.stringify({ name: trimmed }))
    }

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data)
        if (data.done) {
          completed = true
          setLoading(false)
          return
        }
        if (data.error) {
          completed = true
          setError(data.error)
          setLoading(false)
          return
        }
      } catch {
        // Not JSON — treat as a streamed text chunk
      }
      setGreeting((prev) => prev + event.data)
    }

    ws.onerror = () => {
      setError('Could not connect to the server')
      setLoading(false)
    }

    ws.onclose = () => {
      if (!completed) {
        setLoading(false)
      }
    }
  }

  return (
    <main className="app">
      <form className="form" onSubmit={handleSubmit}>
        <label htmlFor="name">Your name</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          autoComplete="name"
          disabled={loading}
        />
        <button type="submit" disabled={loading || !name.trim()}>
          {loading ? 'Streaming…' : 'Greet me'}
        </button>
      </form>
      {error ? <p className="error">{error}</p> : null}
      {greeting ? <h1>{greeting}</h1> : null}
    </main>
  )
}

export default App
