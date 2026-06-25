import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App';
import './index.css';

// Prevent noisy iframe third-party errors or browser extension CORS errors from breaking the preview logs
if (typeof window !== 'undefined') {
  window.addEventListener('error', (event) => {
    // Suppress cross-origin "Script error." which is typical of injected iframe scripts or browser extensions
    if (event.message === 'Script error.' || !event.filename) {
      event.preventDefault();
      return;
    }
  });
  window.addEventListener('unhandledrejection', (event) => {
    // Handle unhandled promise rejections gracefully
    if (event.reason && (event.reason.message === 'Script error.' || String(event.reason).includes('Script error'))) {
      event.preventDefault();
    }
  });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
