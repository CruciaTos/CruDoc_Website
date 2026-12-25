import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import { initLenis } from './motion.js'
import { clean } from './router.jsx'
import './styles/base.css'
import './styles/tones.css'
import './styles/ui.css'
import './styles/pages.css'

const root = document.getElementById('root')
const app = <App initial={root.dataset.path || clean(location.pathname)} />
root.firstElementChild ? hydrateRoot(root, app) : createRoot(root).render(app)
initLenis()
