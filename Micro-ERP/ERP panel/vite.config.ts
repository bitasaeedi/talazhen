import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import federation from '@originjs/vite-plugin-federation'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        federation({
            name: 'ERP_Pannel',
            remotes: {
                HrApp: '/hr/assets/remoteEntry.js',
                AccountingApp: '/accounting/assets/remoteEntry.js',
                AdminPanelApp: '/adminPanel/assets/remoteEntry.js',
            },
            shared: ['react', 'react-dom'],
        }),
    ],
    assetsInclude: ['**/*.md'],
    resolve: {
        alias: {
            '@': path.join(__dirname, 'src'),
        },
    },
    base:'/main/',
    server: {
        port: 5000,
    },
    build: {
        outDir: 'build',
        modulePreload: false,
        target: 'esnext',
        minify: false,
        cssCodeSplit: false,
    },
})
