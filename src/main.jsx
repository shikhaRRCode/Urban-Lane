import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider, useAuth } from './auth/AuthContext.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { ToastProvider } from './context/ToastContext.jsx'

// Bridge: reads the logged-in user's ID from AuthContext and passes it to CartProvider
// This ensures each user gets their own isolated cart in localStorage
function CartBridge({ children }) {
  const { user } = useAuth();
  return (
    <CartProvider userId={user?._id}>
      {children}
    </CartProvider>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <CartBridge>
            <App />
          </CartBridge>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  </StrictMode>,
)
