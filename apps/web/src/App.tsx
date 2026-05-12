import { useEffect, useState } from 'react'
import './App.css'

type HealthResponse = {
  message: string
}

function App() {
  const [data, setData] = useState<HealthResponse | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function loadHealth() {
      try {
        const response = await fetch('/api/health')

        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`)
        }

        const result = (await response.json()) as HealthResponse
        setData(result)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setIsLoading(false)
      }
    }

    loadHealth()
  }, [])

  return (
    <main className="page">
      <section className="panel">
        <h1>API Health</h1>
        {isLoading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
        {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
      </section>
    </main>
  )
}

export default App
