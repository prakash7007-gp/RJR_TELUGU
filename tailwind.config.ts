import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: "#fdf2f2",
                    100: "#fbe5e5",
                    200: "#f8cfcf",
                    300: "#f3adad",
                    400: "#eb7f7f",
                    500: "var(--primary)", // #cc2220
                    600: "#b81e1c",
                    700: "#991917",
                    800: "#7a1412",
                    900: "#63100f",
                    950: "#360908",
                },
                secondary: {
                    50: "#fffef2",
                    100: "#fffbe6",
                    200: "#fff5bf",
                    300: "#feeb8a",
                    400: "var(--secondary)", // #fdad14
                    500: "#e5a112",
                    600: "#c1870f",
                    700: "#91650b",
                    800: "#6b4a08",
                    900: "#573d07",
                },
                white: "#ffffff",
            },
            fontFamily: {
                sans: ["var(--font-noto-sans-telugu)"],
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
            animation: {
                blob: "blob 7s infinite",
                "fade-in-up": "fadeInUp 0.8s ease-out forwards",
                "spin-slow": "spin 8s linear infinite",
            },
            keyframes: {
                blob: {
                    "0%": {
                        transform: "translate(0px, 0px) scale(1)",
                    },
                    "33%": {
                        transform: "translate(30px, -50px) scale(1.1)",
                    },
                    "66%": {
                        transform: "translate(-20px, 20px) scale(0.9)",
                    },
                    "100%": {
                        transform: "translate(0px, 0px) scale(1)",
                    },
                },
                fadeInUp: {
                    "0%": {
                        opacity: "0",
                        transform: "translateY(20px)",
                    },
                    "100%": {
                        opacity: "1",
                        transform: "translateY(0)",
                    },
                },
            },
        },
    },
    plugins: [],
};
export default config;
