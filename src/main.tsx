import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { getLogger } from './utils/logger'

const logger = getLogger('main')

logger.info('==> Application initializing', { mode: import.meta.env.MODE })

const rootElement = document.getElementById('root')
if (!rootElement) {
  logger.error('Root element not found', { selector: '#root' })
  throw new Error('Root element not found')
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

logger.info('<== Application initialized successfully', { success: true })