import React from 'react'
import { Link } from 'react-router-dom'
import './NotFound.css'

/**
 * Página 404 - Não Encontrada
 * Apresentada quando o utilizador tenta aceder a uma rota que não existe
 * Fornece um link para voltar à página inicial
 */
const NotFound = () => {
  return (
    <div className="not-found">
      <div className="container">
        <div className="not-found-content">
          {/* Código de erro 404 em destaque */}
          <h1>404</h1>
          
          {/* Título da mensagem de erro */}
          <h2>Página Não Encontrada</h2>
          
          {/* Mensagem explicativa */}
          <p>A página que procuras não existe ou foi movida.</p>
          
          {/* Link para regressar à página inicial */}
          <Link to="/" className="btn">
            Voltar à Página Inicial
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NotFound