"use client";

import { useEffect, useState } from "react";
import { useThemeStore } from "@/store/themeStore";

export default function ThemeToggle() {
  const { dark, toggle } = useThemeStore();
  const [mounted, setMounted] = useState(false);

  // Fix hydration issue
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // ⛔ prevents mismatch

  return (
    <button
      onClick={toggle}
      className="px-3 py-1 rounded-xl border text-sm transition
                 bg-white dark:bg-gray-800 
                 text-gray-800 dark:text-white 
                 border-gray-300 dark:border-gray-600
                 hover:bg-gray-100 dark:hover:bg-gray-700"
    >
      {dark ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}