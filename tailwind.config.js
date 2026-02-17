/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Poppins', 'sans-serif'],
            },
            colors: {
                primary: {
                    DEFAULT: '#ea580c', // Orange-600 (Vibrant Food/Appetite)
                    50: '#fff7ed',
                    100: '#ffedd5',
                    200: '#fed7aa',
                    300: '#fdba74',
                    400: '#fb923c',
                    500: '#f97316',
                    600: '#ea580c',
                    700: '#c2410c',
                    800: '#9a3412',
                    900: '#7c2d12',
                },
                secondary: {
                    DEFAULT: '#facc15', // Yellow-400 (Premium/Gold)
                    50: '#fefce8',
                    100: '#fef9c3',
                    200: '#fef08a',
                    300: '#facc15',
                    400: '#facc15',
                    500: '#eab308',
                    600: '#ca8a04',
                    700: '#a16207',
                    800: '#854d0e',
                    900: '#713f12',
                },
                accent: {
                    DEFAULT: '#06b6d4', // Cyan-500
                    foreground: '#ffffff',
                },
            }
        },
    },
    plugins: [],
}
