import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import federation from '@originjs/vite-plugin-federation'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        federation({
            name: 'HR_app',
            filename: 'remoteEntry.js',
            exposes: {
                './HrApp': './src/RemoteRoot',
            },
            shared: ['react', 'react-dom'],
        }),
    ],
    base: '/hr/',
    assetsInclude: ['**/*.md'],
    resolve: {
        alias: {
            '@': path.join(__dirname, 'src'),
        },
    },
    server: {
        port: 5001,
    },
    build: {
        outDir: 'build',
        modulePreload: false,
        target: 'esnext',
        minify: false,
        cssCodeSplit: false,
        assetsDir: 'assets',
    },
})
