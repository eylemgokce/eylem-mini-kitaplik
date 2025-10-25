/** @type {import('tailwindcss').Config} */
module.exports = {
  // content alanını güncelliyoruz:
  content: [
    "./index.html",
    // ESKİ: "./src/**/*.{js,ts,jsx,tsx}",
    // YENİ: Tek dosya React kullandığınız için, sadece .jsx ve .js'i taramalı
    "./src/**/*.jsx", 
    "./src/**/*.js"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}