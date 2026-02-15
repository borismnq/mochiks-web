import typography from "@tailwindcss/typography";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}",
    "./content/**/*.{md,yml,yaml}",
    "./public/admin/index.html",
  ],
  theme: {
    extend: {
      colors: {
        tinta: "#18181B",
        arcilla: "#C2410C",
        maiz: "#FACC15",
        bosque: "#14532D",
        cielo: "#E0F2FE",
        lgbtRojo: "#E40303",
        lgbtNaranja: "#FF8C00",
        lgbtAmarillo: "#FFED00",
        lgbtVerde: "#008026",
        lgbtAzul: "#004DFF",
        lgbtVioleta: "#750787",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [typography],
};
