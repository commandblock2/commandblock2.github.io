import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
    plugins: [svelte()],

    publicDir: false,
    base: './',

    build: {
        outDir: 'static/bundle',
        manifest: 'manifest.json',
        rolldownOptions: {
            input: 'src/main.ts'
        }
    },

    server: {
        host: '127.0.0.1',
        port: 5173,
        strictPort: true,

        origin: 'http://127.0.0.1:5173',

        cors: {
            origin: 'http://127.0.0.1:1111'
        }
    }
});
