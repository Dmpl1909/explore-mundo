// Importação das bibliotecas principais do React
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

// Importação do componente principal da aplicação
import App from './App.jsx'

// Importação dos estilos globais
import './index.css'

/**
 * Ponto de entrada da aplicação
 * Renderiza o componente App dentro do elemento com id 'root'
 * Envolve a aplicação com BrowserRouter para suporte a rotas
 * e StrictMode para detetar potenciais problemas no código
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)