import { useEffect, useState } from 'react'
import { checkHealth } from './services/api'

function App() {
  const [status, setStatus] = useState(null)

  useEffect(() => {
    checkHealth().then(setStatus).catch(() => setStatus({ status: 'unreachable' }))
  }, [])

  return (
    <div>
      <h1>ETR Engine</h1>
      <p>Backend: {status ? status.status : 'checking...'}</p>
    </div>
  )
}

export default App
