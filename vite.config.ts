import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { VitePWA } from 'vite-plugin-pwa'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

import { cloudflare } from '@cloudflare/vite-plugin'

import { intlayer } from 'vite-intlayer'

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    cloudflare({ viteEnvironment: { name: 'ssr' } }),
    tailwindcss(),
    tanstackStart({
      router: {
        routeFileIgnorePattern: '\\.content\\.',
      },
    }),
    viteReact(),
    intlayer(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: null,
      includeAssets: ['favicon.png'],
      manifest: {
        name: 'Dee Mai',
        short_name: 'Dee Mai',
        description: 'ไม่รู้อะไร ก็แค่ตั้งคำถามแล้วสุ่มเอาก็พอแล้วป่ะ',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        background_color: '#181926',
        theme_color: '#181926',
        icons: [
          {
            src: '/favicon.png',
            sizes: '640x640',
            type: 'image/png',
            purpose: 'any',
          },
        ],
      },
    }),
  ],
})

export default config
