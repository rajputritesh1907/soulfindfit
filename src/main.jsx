import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Toaster
      position="bottom-center"
      toastOptions={{
        duration: 2800,
        style: {
          background: '#080808',
          color: '#FFF9D9',
          borderRadius: '9999px',
          padding: '10px 18px',
          fontSize: '12px',
          fontWeight: '500',
          letterSpacing: '0.025em',
          border: '1px solid rgba(255, 249, 217, 0.16)',
        },
        success: {
          iconTheme: {
            primary: '#FFF9D9',
            secondary: '#080808',
          },
        },
        error: {
          style: {
            background: '#2B1111',
            color: '#FFF9D9',
          },
        },
      }}
    />
  </StrictMode>
);
