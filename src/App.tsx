import { useState } from 'react'
import './App.css'
import Virtualizedlist from './components/Virtualizedlist'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Virtualizedlist />
    </>
  )
}

export default App
