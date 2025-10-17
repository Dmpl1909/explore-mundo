// Importação das dependências do Vite
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Configuração do Vite para a aplicação React
 * Vite é o build tool utilizado para desenvolvimento e produção
 * Documentação: https://vite.dev/config/
 */
export default defineConfig({
  // Plugins utilizados - neste caso, apenas o plugin do React
  plugins: [react()],
})
