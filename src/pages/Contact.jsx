// pages/Contact.jsx (ATUALIZADO)
import React, { useState } from 'react'
import './Contact.css'

/**
 * Componente da página de Contactos
 * Apresenta um formulário de contacto completo com:
 * - Informações de contacto da empresa
 * - Horários de atendimento
 * - Formulário de envio de mensagens com validação
 * - Secção de testemunhos/comentários de clientes
 */
const Contact = () => {
  // Estado para armazenar os dados do formulário (nome, email e assunto)
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    assunto: ''
  })
  
  // Estado para armazenar os erros de validação de cada campo
  const [errors, setErrors] = useState({})
  
  // Estado para controlar se o formulário foi submetido com sucesso
  const [isSubmitted, setIsSubmitted] = useState(false)

  // Array com testemunhos de clientes satisfeitos
  // Cada comentário inclui: id, nome, localização, texto, avaliação (1-5 estrelas), data e avatar
  const comentarios = [
    {
      id: 1,
      nome: "Ana Silva",
      local: "Lisboa",
      comentario: "A ExploreMundo organizou a minha viagem à Tailândia e foi incrível! Tudo perfeito desde o início ao fim.",
      rating: 5,
      data: "2025-01-15",
      avatar: "👩"
    },
    {
      id: 2,
      nome: "Miguel Santos",
      local: "Porto",
      comentario: "Experiência fantástica no Peru! Os guias eram muito conhecedores e a organização impecável.",
      rating: 5,
      data: "2025-01-10",
      avatar: "👨"
    },
    {
      id: 3,
      nome: "Carla Oliveira",
      local: "Faro",
      comentario: "Já viajei 3 vezes com a ExploreMundo e sempre superaram as minhas expectativas. Recomendo!",
      rating: 4,
      data: "2025-01-08",
      avatar: "👩"
    }
  ]

  // Array com os horários de atendimento ao cliente
  // Organizado por dia da semana com os respectivos horários de funcionamento
  const horarios = [
    { dia: 'Segunda-feira', horario: '09:00 - 18:00' },
    { dia: 'Terça-feira', horario: '09:00 - 18:00' },
    { dia: 'Quarta-feira', horario: '09:00 - 18:00' },
    { dia: 'Quinta-feira', horario: '09:00 - 18:00' },
    { dia: 'Sexta-feira', horario: '09:00 - 18:00' },
    { dia: 'Sábado', horario: '10:00 - 14:00' },
    { dia: 'Domingo', horario: 'Fechado' }
  ]

  // Array com as diferentes formas de contacto disponíveis
  // Inclui telefone, email, morada e linha de emergência com ícones
  const contactos = [
    { tipo: 'Telefone', valor: '+351 123 456 789', icon: '📞' },
    { tipo: 'Email', valor: 'geral@exploremundo.pt', icon: '✉️' },
    { tipo: 'Morada', valor: 'Av. da Liberdade 123, Lisboa', icon: '📍' },
    { tipo: 'Emergência', valor: '+351 987 654 321', icon: '🚨' }
  ]

  /**
   * Valida o formato do endereço de email usando expressão regular
   * @param {string} email - Endereço de email a validar
   * @returns {boolean} - True se o email for válido, false caso contrário
   */
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  /**
   * Manipula as alterações nos campos do formulário
   * Atualiza o estado formData e limpa os erros do campo quando o utilizador digita
   * @param {Event} e - Evento de mudança do input
   */
  const handleChange = (e) => {
    const { name, value } = e.target
    
    // Atualiza o valor do campo correspondente no estado
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Remove o erro do campo quando o utilizador começa a digitar
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  /**
   * Manipula o envio do formulário
   * Valida todos os campos obrigatórios e apresenta feedback ao utilizador
   * @param {Event} e - Evento de submissão do formulário
   */
  const handleSubmit = (e) => {
    // Previne o comportamento padrão de submissão (recarregar a página)
    e.preventDefault()
    
    const newErrors = {}
    
    // Validação do campo nome - verifica se não está vazio
    if (!formData.nome.trim()) {
      newErrors.nome = 'Nome é obrigatório'
    }
    
    // Validação do campo email - verifica se existe e se está num formato válido
    if (!formData.email.trim()) {
      newErrors.email = 'Email é obrigatório'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Email inválido'
    }
    
    // Validação do campo assunto/mensagem - verifica se não está vazio
    if (!formData.assunto.trim()) {
      newErrors.assunto = 'Assunto é obrigatório'
    }
    
    // Se houver erros de validação, atualiza o estado e interrompe o envio
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    
    // Simula o envio do formulário (em produção, faria um pedido à API)
    console.log('Dados do formulário:', formData)
    
    // Apresenta mensagem de sucesso
    setIsSubmitted(true)
    
    // Limpa todos os campos do formulário após envio bem-sucedido
    setFormData({
      nome: '',
      email: '',
      assunto: ''
    })
    
    // Limpa todos os erros
    setErrors({})
    
    // Remove a mensagem de sucesso automaticamente após 5 segundos
    setTimeout(() => {
      setIsSubmitted(false)
    }, 5000)
  }

  /**
   * Renderiza as estrelas de avaliação (rating) de um comentário
   * @param {number} rating - Número de estrelas preenchidas (1-5)
   * @returns {Array} - Array de elementos span com estrelas preenchidas e vazias
   */
  const renderStars = (rating) => {
    // Cria um array com 5 estrelas e preenche as que correspondem à avaliação
    return Array.from({ length: 5 }, (_, index) => (
      <span key={index} className={index < rating ? 'star filled' : 'star'}>
        {index < rating ? '★' : '☆'}
      </span>
    ))
  }

  /**
   * Formata uma string de data no formato português de Portugal
   * @param {string} dateString - Data no formato ISO (YYYY-MM-DD)
   * @returns {string} - Data formatada (ex: "15 de janeiro de 2024")
   */
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' }
    return new Date(dateString).toLocaleDateString('pt-PT', options)
  }

  return (
    <div className="contact">
      <div className="container">
        {/* Cabeçalho da página com título e descrição */}
        <div className="contact-header">
          <h1>Contacta-nos</h1>
          <p>Estamos aqui para ajudar. Envia-nos a tua mensagem e responderemos brevemente.</p>
        </div>

        {/* Grelha principal dividida em duas colunas: informações e formulário */}
        <div className="contact-grid">
          {/* Coluna 1: Informações de Contacto e Horários */}
          <div className="contact-info">
            {/* Cartão com as várias formas de contacto */}
            <div className="info-card">
              <h2>📞 Informações de Contacto</h2>
              <div className="contact-list">
                {/* Mapeia e apresenta cada forma de contacto (telefone, email, etc.) */}
                {contactos.map((contacto, index) => (
                  <div key={index} className="contact-item">
                    <span className="contact-icon">{contacto.icon}</span>
                    <div className="contact-details">
                      <strong>{contacto.tipo}:</strong>
                      <span>{contacto.valor}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cartão com os horários de atendimento por dia da semana */}
            <div className="info-card">
              <h2>🕒 Horários de Atendimento</h2>
              <div className="horarios-list">
                {/* Mapeia e apresenta o horário de cada dia (aplica classe especial para domingo) */}
                {horarios.map((horario, index) => (
                  <div key={index} className={`horario-item ${horario.dia === 'Domingo' ? 'fechado' : ''}`}>
                    <span className="dia">{horario.dia}</span>
                    <span className="horario">{horario.horario}</span>
                  </div>
                ))}
              </div>
              {/* Nota informativa sobre atendimento fora de horário */}
              <div className="horario-nota">
                <p>⏰ <strong>Nota:</strong> Fora do horário de atendimento, podes deixar mensagem no formulário e responderemos no próximo dia útil.</p>
              </div>
            </div>
          </div>

          {/* Coluna 2: Formulário de Contacto */}
          <div className="contact-form-section">
            <form className="contact-form" onSubmit={handleSubmit}>
              {/* Mensagem de sucesso - aparece apenas após envio bem-sucedido */}
              {isSubmitted && (
                <div className="success-message">
                  ✅ Mensagem enviada com sucesso! Entraremos em contacto brevemente.
                </div>
              )}
              
              {/* Campo de input para o nome do utilizador */}
              <div className="form-group">
                <label htmlFor="nome" className="form-label">
                  Nome *
                </label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  className={`form-input ${errors.nome ? 'error' : ''}`}
                  aria-describedby={errors.nome ? 'nome-error' : undefined}
                  placeholder="O seu nome completo"
                />
                {/* Mensagem de erro - aparece se o campo for inválido */}
                {errors.nome && (
                  <span id="nome-error" className="error-message" role="alert">
                    {errors.nome}
                  </span>
                )}
              </div>
              
              {/* Campo de input para o email do utilizador */}
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  placeholder="seu.email@exemplo.com"
                />
                {/* Mensagem de erro para email inválido ou vazio */}
                {errors.email && (
                  <span id="email-error" className="error-message" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>
              
              {/* Campo de textarea para a mensagem/assunto */}
              <div className="form-group">
                <label htmlFor="assunto" className="form-label">
                  Mensagem *
                </label>
                <textarea
                  id="assunto"
                  name="assunto"
                  value={formData.assunto}
                  onChange={handleChange}
                  rows="5"
                  className={`form-textarea ${errors.assunto ? 'error' : ''}`}
                  aria-describedby={errors.assunto ? 'assunto-error' : undefined}
                  placeholder="Como podemos ajudar? Conte-nos sobre a sua próxima aventura..."
                />
                {/* Mensagem de erro se o campo estiver vazio */}
                {errors.assunto && (
                  <span id="assunto-error" className="error-message" role="alert">
                    {errors.assunto}
                  </span>
                )}
              </div>
              
              {/* Botão de submissão do formulário */}
              <button type="submit" className="btn btn-submit">
                📨 Enviar Mensagem
              </button>
            </form>
          </div>
        </div>

        {/* Secção de Testemunhos de Clientes */}
        <div className="comentarios-section">
          <h2>🌟 O que dizem os nossos viajantes</h2>
          <div className="comentarios-grid">
            {/* Mapeia e apresenta cada comentário de cliente */}
            {comentarios.map(comentario => (
              <div key={comentario.id} className="comentario-card">
                {/* Cabeçalho do comentário com avatar, nome, local e estrelas */}
                <div className="comentario-header">
                  <div className="avatar">{comentario.avatar}</div>
                  <div className="comentario-info">
                    <h4>{comentario.nome}</h4>
                    <span className="local">{comentario.local}</span>
                  </div>
                  {/* Apresenta as estrelas de avaliação (1-5) */}
                  <div className="rating">
                    {renderStars(comentario.rating)}
                  </div>
                </div>
                {/* Texto do comentário entre aspas */}
                <p className="comentario-text">"{comentario.comentario}"</p>
                {/* Data do comentário formatada */}
                <div className="comentario-date">
                  {formatDate(comentario.data)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact