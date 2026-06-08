/**
 * Punto entrada React+Vite montando tema Bootstrap + rutas SPA.
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
/** Import CSS principal Bootstrap compilado NPM + tema propio muy violeta. */
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/globals.css';
import './styles/tailwind.css';
/** JS Bootstrap registra comportamiento declarando `data-bs-*` sobre DOM (Navbar colapsado, etc.). */
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import App from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
