import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AppValid } from './context/AppValid.jsx'

createRoot(document.getElementById('root')).render(
  <AppValid>
    <App />
  </AppValid>
)
