"use client";

import { useState } from "react";
import SearchBar from "@/app/components/SearchBar";

interface WeatherData {
  name: string;
  weather: {
    description: string;
    icon: string;
  }[];
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
}

export default function Home() {
  const [weather, setWeather] = useState<WeatherData | null>(null);

  async function handleSearch(city: string) {
    try {
      const res = await fetch(`/api/weather?city=${city}`);
      const data: WeatherData = await res.json();
      setWeather(data);
    } catch (error) {
      alert("날씨 정보를 불러오는 데 실패했습니다.");
    }
  }

  return (
    <main className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">🌤 날씨 검색</h1>
      <SearchBar onSearch={handleSearch} />

      {weather && (
        <div className="p-4 border rounded dark:border-gray-700">
          <h2 className="text-lg font-semibold">{weather.name}</h2>
          <p>{weather.weather[0].description}</p>
          <p className="text-xl">{weather.main.temp}°C</p>
        </div>
      )}
    </main>
  );
}
