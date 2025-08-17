"use client";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

interface Props {
  onSearch: (city: string) => void;
}

export default function SearchBar({ onSearch }: Props) {
  const [input, setInput] = useState("");
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className="flex gap-2">
      <input
        type="text"
        placeholder="도시 이름 입력"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className={`px-3 py-2 border rounded w-full ${
          theme === "light"
            ? "bg-yellow-100 border-amber-300"
            : "bg-gray-800 text-white"
        }`}
      />
      <button
        onClick={() => onSearch(input)}
        className={`px-4 py-2 rounded ${
          theme === "light" ? "bg-blue-900 text-white" : "bg-blue-500 text-white hover:bg-blue-600"
        }`}
      >
        검색
      </button>
    </div>
  );
}
