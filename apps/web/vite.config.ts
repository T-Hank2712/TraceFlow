import { fileURLToPath, URL } from 'node:url';

import react from '@vitejs/plugin-react';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, loadEnv } from 'vite';

import { parseFrontendEnvironment } from './src/shared/config/environment-schema.js';

export default defineConfig(({ mode }) => {
    const loadedEnvironment = loadEnv(mode, process.cwd(), 'VITE_');

    parseFrontendEnvironment({
        VITE_CONTROL_API_BASE_URL:
            process.env.VITE_CONTROL_API_BASE_URL ??
            loadedEnvironment.VITE_CONTROL_API_BASE_URL,
        VITE_ENABLE_DEVTOOLS:
            process.env.VITE_ENABLE_DEVTOOLS ??
            loadedEnvironment.VITE_ENABLE_DEVTOOLS,
    });

    return {
        plugins: [
            tanstackRouter({
                target: 'react',
                autoCodeSplitting: true,
            }),
            react(),
            tailwindcss(),
        ],
        resolve: {
            alias: {
                '@': fileURLToPath(new URL('./src', import.meta.url)),
            },
        },
        server: {
            port: 5173,
            proxy: {
                '/control': {
                    target: 'http://localhost',
                    changeOrigin: true,
                },
            },
        },
    };
});