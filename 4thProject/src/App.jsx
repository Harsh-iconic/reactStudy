import { useState } from 'react'
import Card from './components/Card'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='bg-green-400 text-black p-4 rounded-xl' >hello</h1>
      <Card username = "harsh" btnText = "read" />
      <Card username = "iconic" />

    </>
  )
}

export default App
