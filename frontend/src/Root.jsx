import { StrictMode } from 'react'
import { AnimatePresence } from 'framer-motion'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import AppPreloader from './components/AppPreloader'
import { useAssetsPreload } from './hooks/useAssetsPreload'

function RootContent() {
  const { progress, ready } = useAssetsPreload()

  return (
    <AnimatePresence mode="wait">
      {ready ? (
        <BrowserRouter key="app-router">
          <App />
        </BrowserRouter>
      ) : (
        <AppPreloader key="app-preloader" progress={progress} />
      )}
    </AnimatePresence>
  )
}

function Root() {
  return (
    <StrictMode>
      <RootContent />
    </StrictMode>
  )
}

export default Root
