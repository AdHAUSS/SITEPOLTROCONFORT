import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
// Fallback SPA do GitHub Pages (PR #14): o public/404.html salva o caminho
// pedido em sessionStorage e volta para a base; aqui o caminho é restaurado
// antes da primeira renderização, para a rota real resolver.
try {
  const saved = sessionStorage.getItem('spa-redirect')
  if (saved) {
    sessionStorage.removeItem('spa-redirect')
    history.replaceState(null, '', saved)
  }
} catch { /* sessionStorage indisponível: segue na rota atual */ }
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
