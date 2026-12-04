export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { navy: '#061C36', ink: '#1F3A5F', sky: '#6F8FAF', gold: '#D9B350', sand: '#F2E8D5' },
    fontFamily: { display: ['var(--font-display)'], sans: ['var(--font-body)'] },
  } },
}
