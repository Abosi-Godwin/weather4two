/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                // 🌊 Bahama Blue
                "bahama-blue": {
                    50: "#f0f9ff",
                    100: "#e0f2fe",
                    200: "#b9e7fe",
                    300: "#7cd5fd",
                    400: "#36c1fa",
                    500: "#0caaeb",
                    600: "#0088c9",
                    700: "#016da3",
                    800: "#066290",
                    900: "#0b4c6f",
                    950: "#07304a"
                },

                // ⚪ Neutral Gray
                gray: {
                    50: "#f9fafb",
                    100: "#f3f4f6",
                    200: "#e5e7eb",
                    300: "#d1d5db",
                    400: "#9ca3af",
                    500: "#6b7280",
                    600: "#4b5563",
                    700: "#374151",
                    800: "#1f2937",
                    900: "#111827"
                },

                // 🌞 Sunny Accent
                sunny: {
                    50: "#fffdea",
                    100: "#fef9c3",
                    200: "#fde68a",
                    300: "#fcd34d",
                    400: "#fbbf24",
                    500: "#f59e0b",
                    600: "#d97706",
                    700: "#b45309",
                    800: "#92400e",
                    900: "#78350f"
                }
            }
        }
    },
    plugins: []
};
 