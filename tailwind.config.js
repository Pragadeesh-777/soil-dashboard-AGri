/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'neon-green': '#39ff14',
                'neon-blue': '#00f3ff',
                'neon-purple': '#bc13fe',
                'neon-orange': '#ff5e00',
                'dark-bg': '#050505',
                'dark-panel': '#101010',
                'dark-hover': '#1a1a1a',
            },
            fontFamily: {
                'orbitron': ['Orbitron', 'sans-serif'],
                'inter': ['Inter', 'sans-serif'],
            },
            animation: {
                'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'glow': 'glow 2s ease-in-out infinite alternate',
                'float': 'float 3s ease-in-out infinite',
                'leaf-fall': 'leaf-fall 5s linear infinite',
                'water-ripple': 'water-ripple 2s ease-out infinite',
                'bounce-gentle': 'bounce-gentle 2s ease-in-out infinite',
                'spin-slow': 'spin-slow 4s linear infinite',
                'fade-in-out': 'fade-in-out 3s ease-in-out infinite',
                'scale-pulse': 'scale-pulse 2s ease-in-out infinite',
                'slide-up': 'slide-up 1s ease-out',
                'rotate-continuous': 'rotate-continuous 8s linear infinite',
                'petal-fall': 'petal-fall 6s linear infinite',
                'butterfly': 'butterfly 4s ease-in-out infinite',
                'sun-rays': 'sun-rays 3s ease-in-out infinite',
                'wind-sweep': 'wind-sweep 4s ease-in-out infinite',
                'acorn-fall': 'acorn-fall 7s linear infinite',
                'snow-fall': 'snow-fall 8s linear infinite',
                'frost': 'frost 5s ease-in-out infinite',
                'icicle': 'icicle 6s linear infinite',
                'ripple': 'ripple 0.6s ease-out',
                'icon-morph': 'icon-morph 0.3s ease-in-out',
                'notification-slide': 'notification-slide 0.5s ease-out',
                'loading-spin': 'loading-spin 1s linear infinite',
            },
            keyframes: {
                glow: {
                    '0%': { boxShadow: '0 0 5px #39ff14' },
                    '100%': { boxShadow: '0 0 20px #39ff14, 0 0 10px #39ff14' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                'leaf-fall': {
                    '0%': { transform: 'translateY(-100vh) rotate(0deg)', opacity: 1 },
                    '100%': { transform: 'translateY(100vh) rotate(360deg)', opacity: 0 },
                },
                'water-ripple': {
                    '0%': { transform: 'scale(0)', opacity: 1 },
                    '100%': { transform: 'scale(4)', opacity: 0 },
                },
                'bounce-gentle': {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-5px)' },
                },
                'spin-slow': {
                    from: { transform: 'rotate(0deg)' },
                    to: { transform: 'rotate(360deg)' },
                },
                'fade-in-out': {
                    '0%, 100%': { opacity: 0.5 },
                    '50%': { opacity: 1 },
                },
                'scale-pulse': {
                    '0%, 100%': { transform: 'scale(1)' },
                    '50%': { transform: 'scale(1.05)' },
                },
                'slide-up': {
                    from: { transform: 'translateY(20px)', opacity: 0 },
                    to: { transform: 'translateY(0)', opacity: 1 },
                },
                'rotate-continuous': {
                    from: { transform: 'rotate(0deg)' },
                    to: { transform: 'rotate(360deg)' },
                },
            },
        },
    },
    plugins: [],
}