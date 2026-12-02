import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.{js,jsx,ts,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    purple: '#2e0854',
                    'purple-dark': '#250645',
                    'purple-deep': '#1c0333',
                    violet: '#5b40cf',
                    gold: '#ffc107',
                    'gold-hover': '#f59e0b',
                    amber: '#f59e0b',
                    orange: '#f2650b',
                    'orange-hover': '#ea580c',
                    navy: '#2e0854',
                    'navy-hover': '#3b0764',
                },
            },
            fontFamily: {
                sans: ['Outfit', ...defaultTheme.fontFamily.sans],
            },
            typography: {
                DEFAULT: {
                    css: {
                        h1: { marginTop: '1.5em', marginBottom: '0.5em' },
                        h2: { marginTop: '1.25em', marginBottom: '0.5em' },
                        h3: { marginTop: '1em', marginBottom: '0.5em' },
                        p: { marginTop: '0.5em', marginBottom: '0.75em' },
                    },
                },
                lg: {
                    css: {
                        h1: { marginTop: '1.5em', marginBottom: '0.5em' },
                        h2: { marginTop: '1.25em', marginBottom: '0.5em' },
                        h3: { marginTop: '1em', marginBottom: '0.5em' },
                        p: { marginTop: '0.5em', marginBottom: '0.75em' },
                    },
                },
            },
        },
    },

    plugins: [
        forms,
        require('@tailwindcss/typography'),
    ],
};
