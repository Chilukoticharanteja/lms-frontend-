import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// IMPORT CONTEXTS
import { AuthProvider } from './context/AuthContext'
import { LMSProvider } from './context/LMSContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <LMSProvider>
        <App />
      </LMSProvider>
    </AuthProvider>
  </StrictMode>,
)