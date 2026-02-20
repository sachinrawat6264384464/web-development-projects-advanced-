/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                premium: {
                    pink: '#FF8EAD',
                    purple: '#6D28D9',
                    deep: '#2D1B4D',
                    brown: '#8B4513',
                    grey: '#F3F4F6'
                }
            },
            fontFamily: {
                outfit: ['Outfit', 'sans-serif'],
                playfair: ['Playfair Display', 'serif'],
            },
            animation: {
                'marquee': 'marquee 30s linear infinite',
            },
            keyframes: {
                marquee: {
                    '0%': { transform: 'translateX(0%)' },
                    '100%': { transform: 'translateX(-50%)' },
                }
            }
        },
    },
    plugins: [],
}
