/** @type {import('tailwindcss').Config} */

// 🎨 BRAND: Change 'accent' to your brand color.
// All NativeWind classes using bg-accent, text-accent, border-accent update automatically.
// Also update Theme.accent in lib/theme.ts to match.

module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        background: '#08080F',
        accent: '#8B5CF6',      // 🎨 BRAND: Aura violet
        surface: '#12121E',
        surface2: '#1C1C2E',
        muted: '#6b7280',
      },
    },
  },
  plugins: [],
}
