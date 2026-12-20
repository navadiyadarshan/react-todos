import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './styles/main.css'
import './styles/header.css'
import './styles/app.css'
import './styles/home.css'
import './lib/install'

import App from './App.jsx'
import { normalizePath } from './lib/seo'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Reuse the built HTML only when it was built for this exact address.
if (root.dataset.path === normalizePath(window.location.pathname)) hydrateRoot(root, app)
else createRoot(root).render(app)
