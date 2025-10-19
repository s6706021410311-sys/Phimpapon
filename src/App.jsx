import { useState } from 'react'
import './App.css'
import Dashboard from './component/dashboard'

function App() {
  const [count, setCount] = useState([]);

  return (
    <>
      <Dashboard/>
    </>
  )
}

export default App
