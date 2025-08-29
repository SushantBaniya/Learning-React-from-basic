import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './Components/card'
function App() {
  const [count, setCount] = useState(0)
let obj={username:"Sushant Baniya"}
  return (
<>Tailwind css <Card username="Sushant Baniya" />
<Card username="Someone"/></>

  )
}

export default App
