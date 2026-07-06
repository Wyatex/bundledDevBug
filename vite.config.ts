import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import UnoCSS from 'unocss/vite'

// https://vite.dev/config/
export default defineConfig({
  experimental: {
    bundledDev: true
  },
  plugins: [vue(), vueDevTools(), UnoCSS()],
})
