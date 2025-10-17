// components/Navbar.jsx 
import React from 'react'
import { NavLink } from 'react-router-dom'
import Logo from './Logo'
import './Navbar.css'

/**
 * Componente da barra de navegação
 * Apresenta o logótipo e os links de navegação para as diferentes páginas
 * Utiliza NavLink para destacar a página ativa
 */
const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="nav-content">
          {/* Logótipo clicável que redireciona para a página inicial */}
          <NavLink to="/" className="logo-link">
            <Logo size="medium" />
          </NavLink>
          
          {/* Lista de links de navegação */}
          <ul className="nav-links">
            <li>
              {/* Link para a página inicial com classe ativa quando selecionado */}
              <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Home
              </NavLink>
            </li>
            <li>
              {/* Link para a página Sobre */}
              <NavLink to="/sobre" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Sobre
              </NavLink>
            </li>
            <li>
              {/* Link para a página de Contactos */}
              <NavLink to="/contactos" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Contactos
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar