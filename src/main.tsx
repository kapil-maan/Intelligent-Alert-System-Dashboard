import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Start MSW in dev — fire and forget, don't block rendering
if (import.meta.env.DEV) {
  import('./mocks').then(({ initMocks }) => initMocks());
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
