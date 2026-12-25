import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { ROUTES, MOVED, meta } from './App.jsx'
export { SITE } from './content/site.js'
export const render = (path) => renderToString(<App initial={path} />)
