// components/Logo.jsx
import React from 'react';
import './Logo.css';

/**
 * Componente do logótipo ExploreMundo
 * Apresenta um SVG com uma bússola e montanhas junto ao texto da marca
 * Suporta diferentes tamanhos (small, medium, large)
 * 
 * @param {string} size - Tamanho do logótipo: 'small', 'medium' ou 'large' (padrão: 'medium')
 * @param {string} className - Classes CSS adicionais opcionais
 */
const Logo = ({ size = 'medium', className = '' }) => {
  // Mapeamento dos tamanhos disponíveis para o SVG
  const sizes = {
    small: '32px',
    medium: '48px',
    large: '64px'
  };

  return (
    <div className={`logo-container ${className}`}>
      {/* SVG do logótipo com bússola e montanhas */}
      <svg 
        width={sizes[size]} 
        height={sizes[size]} 
        viewBox="0 0 48 48" 
        className="logo-svg"
        aria-labelledby="logo-title"
      >
        {/* Título para acessibilidade */}
        <title id="logo-title">ExploreMundo - Agência de Viagens</title>
        
        {/* Círculo de fundo azul */}
        <circle cx="24" cy="24" r="22" fill="#2563eb" className="logo-circle"/>
        
        {/* Desenho da bússola */}
        <circle cx="24" cy="24" r="10" fill="white" stroke="#1e40af" strokeWidth="1.5"/>
        {/* Agulha norte (vermelha) */}
        <path d="M24 14 L26 20 L24 22 L22 20 Z" fill="#dc2626"/>
        {/* Agulha sul (azul) */}
        <path d="M24 34 L22 28 L24 26 L26 28 Z" fill="#2563eb"/>
        {/* Linhas de eixo da bússola */}
        <line x1="24" y1="18" x2="24" y2="30" stroke="#1e40af" strokeWidth="1.5"/>
        <line x1="18" y1="24" x2="30" y2="24" stroke="#1e40af" strokeWidth="1.5"/>
        
        {/* Letras dos pontos cardeais */}
        <text x="24" y="12" textAnchor="middle" fontSize="6" fill="#1e40af" fontWeight="bold">N</text>
        <text x="24" y="38" textAnchor="middle" fontSize="6" fill="#1e40af" fontWeight="bold">S</text>
        
        {/* Silhueta de montanhas na parte inferior */}
        <path d="M8 32 L12 28 L16 32 L20 26 L24 32 L28 28 L32 32 L36 26 L40 32" 
              fill="#059669" opacity="0.8"/>
      </svg>
      
      {/* Texto da marca */}
      <span className={`logo-text logo-${size}`}>
        ExploreMundo
      </span>
    </div>
  );
};

export default Logo;