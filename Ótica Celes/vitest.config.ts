/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config';

/** Testes unitários (utils e dados). Usa a mesma configuração do Astro (alias "@/"). */
export default getViteConfig({
  test: {
    include: ['tests/unit/**/*.test.ts'],
    environment: 'node',
  },
});
