import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/card/Card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <h1 className="text-[64px] font-black">Products</h1>
        
      <div className="flex gap-[80px] mb-[100px]">
        <Card bg="#CBCBCB" />
        <Card bg="#5CA7FF" />
        <Card bg="#D083FF" />
      </div>
        
      <div className="flex gap-[80px]">
        <Card bg="#FF99E2" />
        <Card bg="#CBCBCB" />
        <Card bg="#5CFF62" />
      </div>
    </>
  )
}

export default App
