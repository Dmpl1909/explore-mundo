import React from 'react'
import './Card.css'

/**
 * Componente Card reutilizável
 * Apresenta informação num formato de cartão com título, descrição e ícone opcional
 * 
 * @param {string} title - Título do cartão
 * @param {string} description - Descrição do cartão
 * @param {string|ReactElement} icon - Ícone opcional (emoji ou componente)
 * @param {ReactNode} children - Conteúdo adicional opcional
 */
const Card = ({ title, description, icon, children }) => {
  return (
    <div className="card">
      {/* Apresenta o ícone apenas se fornecido */}
      {icon && <div className="card-icon">{icon}</div>}
      
      {/* Título do cartão */}
      <h3 className="card-title">{title}</h3>
      
      {/* Descrição do cartão */}
      <p className="card-description">{description}</p>
      
      {/* Conteúdo adicional opcional */}
      {children}
    </div>
  )
}

export default Card