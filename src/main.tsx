import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import SiteLoader from './components/common/SiteLoader.tsx'
import { purgeSessionCredentials } from './utils/sessionCredentials.ts'

purgeSessionCredentials()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SiteLoader />
    <App />
  </StrictMode>,
)
