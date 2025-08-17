"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      style={{ backgroundColor: theme === "light" ? "#FEFCBF" : "#D1D5DB" }}
      className={`p-2 border rounded ${theme === "light" ? "border-amber-300" : "border-gray-700"}`}
    >
      {theme === "light" ? "🌞" : "🌙"}
    </button>
  );
}