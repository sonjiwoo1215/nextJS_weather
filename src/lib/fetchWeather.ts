export async function fetchWeather(city: string) {
  const res = await fetch(`/api/weather?city=${city}`);
  if (!res.ok) throw new Error("날씨 정보를 가져올 수 없습니다.");
  return res.json();
}
