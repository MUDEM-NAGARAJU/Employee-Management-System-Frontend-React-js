import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Third from './Components/Third.jsx'
import App from './App.jsx'
import Second from './Components/Second.jsx'

import FirstComponent from './Components/FirstComponent.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FirstComponent />
    <Second />
    <Third />
  </StrictMode>
)
