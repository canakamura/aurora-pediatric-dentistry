import type { Config } from "tailwindcss";
const config: Config = { content: ["./src/**/*.{astro,html,js,ts}"], theme: { extend: { colors: { ink: "#17324d", sky: "#eaf7ff", coral: "#ff8c7c", mint: "#dff6ee", sunshine: "#ffeab1" }, boxShadow: { soft: "0 14px 40px rgba(23, 50, 77, .10)" } } }, plugins: [] };
export default config;
