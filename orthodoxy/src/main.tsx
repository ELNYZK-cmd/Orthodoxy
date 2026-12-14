import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import SafeHashRouter from './lib/SafeHashRouter';
import App from './App';
import { AuthProvider } from './lib/auth';
import { legacyHashTarget } from './lib/legacy';
import { IS_SINGLE } from './lib/site';
import './styles/theme.css';

const Router = IS_SINGLE ? SafeHashRouter : BrowserRouter;
if (IS_SINGLE) {
  // رابط قديم مثل #3-thaluth ← #/articles/3-thaluth
  const fix = () => {
    const target = legacyHashTarget('/', window.location.hash);
    if (target) window.location.hash = '#' + target;
  };
  fix();
  window.addEventListener('hashchange', fix);
} else {
  const legacy = legacyHashTarget(window.location.pathname, window.location.hash);
  if (legacy) window.history.replaceState(null, '', legacy);
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <Router>
        <AuthProvider>
          <App />
        </AuthProvider>
      </Router>
    </ErrorBoundary>
  </React.StrictMode>,
);
