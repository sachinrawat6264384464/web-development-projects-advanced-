/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#fbf7ef',
                    100: '#f5ebd6',
                    200: '#ebd5ac',
                    300: '#dfb87d',
                    400: '#d49851',
                    500: '#cd7d36',
                    600: '#c0632b',
                    700: '#a04d25',
                    800: '#823e24',
                    900: '#6a3421',
                    950: '#381910',
                },
                secondary: {
                    50: '#f4f6f7',
                    100: '#e3e8eb',
                    200: '#c7d2d8',
                    300: '#9eb2bc',
                    400: '#758d9b',
                    500: '#58707e',
                    600: '#485b68',
                    700: '#3d4a54',
                    800: '#354047',
                    900: '#2f373d',
                    950: '#1d2327',
                }
            },
            fontFamily: {
                serif: ['Playfair Display', 'serif'],
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
