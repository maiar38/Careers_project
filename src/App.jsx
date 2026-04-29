import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from "./components/layouts/navbar/Navbar"
import Hero from './components/hero/hero'
function App() {
  
  return (
    <>
      <Navbar/>
      <Hero/>
    </>
  )
}

export default App
