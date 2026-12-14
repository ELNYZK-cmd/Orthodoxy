import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './lib/auth';
import { legacyHashTarget } from './lib/legacy';
import './styles/theme.css';

const legacy = legacyHashTarget(window.location.pathname, window.location.hash);
if (legacy) window.history.replaceState(null, '', legacy);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
