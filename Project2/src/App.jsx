import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'
import Currency from './components/Currency'
const baseUrl = 'http://localhost:3005';

function App() {
  
  return (
    <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh'}}>
      <Currency />
    </div>
  )
}

export default App
