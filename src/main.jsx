import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Rendu simple sans StrictMode pour éviter les doubles rendus
ReactDOM.createRoot(document.getElementById('root')).render(<App />)