/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                maroon: {
                    50: '#fdf2f2',
                    100: '#fbe4e4',
                    200: '#f7cdcd',
                    300: '#f1aaaa',
                    400: '#e57777',
                    500: '#d44e4e',
                    600: '#b93838',
                    700: '#9b2c2c',
                    800: '#800000', // Royal Maroon
                    900: '#6b0000',
                },
                gold: {
                    50: '#fffbea',
                    100: '#fff1c5',
                    200: '#ffe285',
                    300: '#ffcc46',
                    400: '#ffb21b',
                    500: '#f5910b',
                    600: '#d97006',
                    700: '#b45209',
                    800: '#92400e',
                    900: '#78350f',
                    accent: '#D4AF37' // Gold accent
                },
                cream: {
                    50: '#fffdf5',
                    100: '#fffcf0',
                    background: '#FFFDD0' // Cream background
                }
            },
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['Lora', 'serif'],
                cursive: ['"Great Vibes"', 'cursive'],
            },
            animation: {
                'shine': 'shine 1.5s ease-in-out infinite',
            },
            keyframes: {
                shine: {
                    '0%': { left: '-100%' },
                    '100%': { left: '100%' },
                }
            }
        },
    },
    plugins: [],
}
