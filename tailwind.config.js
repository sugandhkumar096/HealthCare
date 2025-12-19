/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0047ab',
                    light: '#3b82f6',
                },
                secondary: {
                    DEFAULT: '#10b981',
                    light: '#34d399',
                },
            },
        },
    },
    plugins: [],
}
