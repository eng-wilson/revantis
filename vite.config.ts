/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // o teste de largura.ts lê responsivo.css como texto para conferir os pontos de quebra
  test: { css: { include: [/responsivo\.css/] } },
})
