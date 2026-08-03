/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
            },
            colors: {
                accent: {
                    DEFAULT: '#3b82f6',
                    soft: '#60a5fa',
                },
            },
            keyframes: {
                'glow-pulse': {
                    '0%, 100%': { opacity: '0.35' },
                    '50%': { opacity: '0.6' },
                },
                'gradient-shift': {
                    '0%, 100%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' },
                },
            },
            animation: {
                'glow-pulse': 'glow-pulse 6s ease-in-out infinite',
                'gradient-shift': 'gradient-shift 8s ease infinite',
            },
        },
    },
    plugins: [],
}
