import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App.jsx'

export { getSeo, renderSeo, STATIC_PATHS, CITY_PATHS } from './lib/seo.js'
export { CITIES } from './data/cities.js'
export { SITE, CITY_BASE } from './data/site.js'

export const render = (path) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
