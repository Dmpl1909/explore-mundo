import React from 'react'
import Card from '../components/Card'
import './About.css'

/**
 * Página "Sobre" da aplicação ExploreMundo
 * Apresenta informações sobre a missão, destinos e equipa através de cartões
 */
const About = () => {
  // Dados dos cartões informativos sobre a empresa
  const cardsData = [
    {
      title: 'Missão',
      description: 'Inspirar viagens únicas e sustentáveis, conectando pessoas com culturas e paisagens extraordinárias enquanto promovemos o turismo responsável.',
      icon: '🎯'
    },
    {
      title: 'Destinos',
      description: 'Explora locais exóticos e culturais desde as praias paradisíacas do Sudeste Asiático até às montanhas majestosas dos Andes.',
      icon: '🗺️'
    },
    {
      title: 'Equipa',
      description: 'Guias experientes e apaixonados por aventura, com conhecimento local profundo e dedicados a criar experiências memoráveis.',
      icon: '👥'
    }
  ]

  return (
    <div className="about">
      <div className="container">
        {/* Cabeçalho da página */}
        <div className="about-header">
          <h1>Sobre a ExploreMundo</h1>
          <p>Descobre a paixão que nos move e os valores que nos guiam em cada aventura</p>
        </div>
        
        {/* Grelha de cartões informativos */}
        <div className="cards-grid">
          {/* Mapeia os dados para criar um cartão para cada item */}
          {cardsData.map((card, index) => (
            <Card
              key={index}
              title={card.title}
              description={card.description}
              icon={card.icon}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default About