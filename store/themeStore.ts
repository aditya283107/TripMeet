import { create } from "zustand";

interface ThemeState {
  dark: boolean;
  setTheme: (value: boolean) => void;
  toggle: () => void;
}

// Helper to safely get initial theme
const getInitialTheme = () => {
  if (typeof window === "undefined") return false;

  const stored = localStorage.getItem("theme");
  if (stored) return stored === "dark";

  // fallback to system preference
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
};

export const useThemeStore = create<ThemeState>((set) => ({
  dark: getInitialTheme(),

  setTheme: (value) => {
    if (typeof window !== "undefined") {
      if (value) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }
    }
    set({ dark: value });
  },

  toggle: () =>
    set((state) => {
      const newTheme = !state.dark;

      if (typeof window !== "undefined") {
        if (newTheme) {
          document.documentElement.classList.add("dark");
          localStorage.setItem("theme", "dark");
        } else {
          document.documentElement.classList.remove("dark");
          localStorage.setItem("theme", "light");
        }
      }

      return { dark: newTheme };
    }),
}));