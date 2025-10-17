// Importação das bibliotecas React necessárias
import React from 'react'
import { Routes, Route } from 'react-router-dom'

// Importação dos componentes da aplicação
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Importação das páginas
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

// Importação dos estilos globais da aplicação
import './App.css'

/**
 * Componente principal da aplicação ExploreMundo
 * Define a estrutura base da aplicação com navegação e rotas
 */
function App() {
  return (
    <div className="app">
      {/* Barra de navegação presente em todas as páginas */}
      <Navbar />
      
      {/* Conteúdo principal que muda conforme a rota */}
      <main className="main-content">
        {/* Definição das rotas da aplicação */}
        <Routes>
          {/* Rota para a página inicial */}
          <Route path="/" element={<Home />} />
          
          {/* Rota para a página Sobre */}
          <Route path="/sobre" element={<About />} />
          
          {/* Rota para a página de Contactos */}
          <Route path="/contactos" element={<Contact />} />
          
          {/* Rota catch-all para páginas não encontradas (404) */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      
      {/* Rodapé presente em todas as páginas */}
      <Footer />
    </div>
  )
}

export default App