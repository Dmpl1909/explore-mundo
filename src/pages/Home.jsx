// pages/Home.jsx 
import React from 'react'
import { useNavigate } from 'react-router-dom'
import Logo from '../components/Logo'
import './Home.css'

/**
 * Página inicial da aplicação ExploreMundo
 * Apresenta uma secção hero com o logótipo, título, descrição e botão de chamada para ação
 */
const Home = () => {
  // Hook para navegação programática entre rotas
  const navigate = useNavigate()

  /**
   * Função que redireciona o utilizador para a página "Sobre"
   * Acionada quando o botão "Saber mais" é clicado
   */
  const handleSaberMais = () => {
    navigate('/sobre')
  }

  return (
    <div className="home">
      {/* Secção hero principal da página */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            {/* Logótipo em tamanho grande */}
            <div className="hero-logo">
              <Logo size="large" />
            </div>
            
            {/* Título principal da página */}
            <h1 className="hero-title">Descobre o mundo com a Explore Mundo</h1>
            
            {/* Subtítulo descritivo */}
            <p className="hero-subtitle">
              A tua próxima aventura começa aqui. Descobre destinos únicos e 
              experiências inesquecíveis com os melhores guias especializados.
            </p>
            
            {/* Botão de chamada para ação */}
            <button onClick={handleSaberMais} className="btn btn-hero">
              Saber mais
            </button>
          </div>
        </div>
        
        {/* Fundo com gradiente decorativo */}
        <div className="hero-background"></div>
      </section>
    </div>
  )
}

export default Home