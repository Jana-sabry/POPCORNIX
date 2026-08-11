import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

export default defineConfig({
    base: '/POPCORNIX/',

    plugins: [
        tailwindcss(),
    ],

    build: {
        rollupOptions: {
            input: {
                main: resolve('index.html'),
                movies: resolve('movies.html'),
                myBooking: resolve('myBooking.html'),
                contactUs: resolve('contactUs.html'),
            },
        },
    },
})