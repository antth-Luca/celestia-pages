import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { copyFile, mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import type { Plugin } from 'vite'

function staticPageRoutes(): Plugin {
    let outputDirectory = ''

    return {
        name: 'static-page-routes',
        apply: 'build',
        configResolved(config) {
            outputDirectory = resolve(config.root, config.build.outDir)
        },
        async closeBundle() {
            for (const route of ['sobre', 'versoes']) {
                const directory = resolve(outputDirectory, route)
                await mkdir(directory, { recursive: true })
                await copyFile(resolve(outputDirectory, 'index.html'), resolve(directory, 'index.html'))
            }
        }
    }
}

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
        staticPageRoutes()
    ],
    base: '/celestia-pages/',
})
