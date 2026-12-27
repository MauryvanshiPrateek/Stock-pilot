import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { ink: "#111827", canvas: "#f5f7fb", accent: "#2563eb" } } }, plugins: [] };
export default config;
