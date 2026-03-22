import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { VersionProvider } from './context/VersionContext'
import { CartProvider } from './context/CartContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <VersionProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </VersionProvider>
    </BrowserRouter>
  </React.StrictMode>
)
