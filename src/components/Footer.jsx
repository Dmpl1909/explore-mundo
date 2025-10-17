// components/Footer.jsx 
import React from 'react'
import Logo from './Logo'
import './Footer.css'

/**
 * Componente do rodapé da aplicação
 * Apresenta o logótipo e os direitos autorais com o ano atual
 */
const Footer = () => {
  // Obtém o ano atual dinamicamente
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Logótipo em tamanho pequeno */}
          <Logo size="small" />
          
          {/* Texto de direitos autorais com ano dinâmico */}
          <p>© {currentYear} ExploreMundo — Todos os direitos reservados</p>
          <p>Desenvolvido por Diogo Lima Nº2024022 Turma:2ºDS</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer