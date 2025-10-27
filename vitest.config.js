import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'node',
    coverage: { provider: 'v8' },
    globals: true,
    include: ['src/**/*.test.{js,jsx}'],
  },
})