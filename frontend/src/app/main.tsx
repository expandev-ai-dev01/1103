import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import '@/assets/styles/globals.css';

/**
 * @entrypoint main
 * @summary Application entry point with React 19 root API
 * @type application-bootstrap
 * @category core-application
 */
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
