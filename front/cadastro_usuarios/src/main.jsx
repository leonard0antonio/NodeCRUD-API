import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './pages/Home'

//o corpo do codigo cria a raiz da aplicação React e renderiza o componente Home dentro do StrictMode, que é uma ferramenta de desenvolvimento para destacar problemas potenciais na aplicação.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Home />
  </StrictMode>,
)
