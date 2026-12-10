
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './kcc.css'
import App from './App.tsx'

createRoot(document.querySelector('html')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
