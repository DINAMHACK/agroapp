/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#2e7d32', // Verde agrícola
                secondary: '#455a64', // Gris pizarra
                accent: '#ff6f00', // Naranja
                background: '#f3f4f6', // Gris claro
            }
        },
    },
    plugins: [],
}
