import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#e6f4fd',
                    100: '#cce9fb',
                    200: '#99d3f7',
                    300: '#66bdf3',
                    400: '#33a7ef',
                    500: '#098DE3',  // Main Royal Blue
                    600: '#0771b6',
                    700: '#055589',
                    800: '#04385c',
                    900: '#021B53',  // Deep Navy Blue
                },
                secondary: {
                    50: '#e8f0f9',
                    100: '#d1e1f3',
                    200: '#a3c3e7',
                    300: '#75a5db',
                    400: '#4787cf',
                    500: '#064393',  // Medium Blue
                    600: '#053676',
                    700: '#042858',
                    800: '#031b3b',
                    900: '#020d1d',
                },
                accent: {
                    50: '#e6f0f9',
                    100: '#cce1f3',
                    200: '#99c3e7',
                    300: '#66a5db',
                    400: '#3387cf',
                    500: '#011647',  // Main accent navy
                    600: '#011235',
                    700: '#010d28',
                    800: '#01091a',
                    900: '#00040d',
                },
                dark: {
                    900: '#020B30',  // Dark Midnight Blue
                },
                neutral: {
                    50: '#F6F7F7',   // Off-White / Light Gray
                    100: '#e5e7eb',
                    200: '#d1d5db',
                    300: '#9ca3af',
                    400: '#83A2C5',  // Soft Steel Blue
                    500: '#6b7280',
                    600: '#4b5563',
                    700: '#374151',
                    800: '#1f2937',
                    900: '#111827',
                },
            },
        },
    },
    plugins: [],
};
export default config;
