import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get("city");
  if (!city)
    return NextResponse.json({ error: "City required" }, { status: 400 });

  const apiKey = process.env.OPENWEATHER_API_KEY;

  try {
    // 1. 도시명 → 위도, 경도 변환 (한글도 정상 처리됨)
    const geoRes = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
        city
      )}&limit=1&appid=${apiKey}`
    );

    if (!geoRes.ok) {
      return NextResponse.json(
        { error: "Geocoding API 요청 실패" },
        { status: geoRes.status }
      );
    }

    const geoData = await geoRes.json();
    if (!geoData || geoData.length === 0) {
      return NextResponse.json({ error: "City not found" }, { status: 404 });
    }

    const { lat, lon } = geoData[0];

    // 2. 좌표 기반 날씨 조회
    const weatherRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=kr`
    );

    if (!weatherRes.ok) {
      return NextResponse.json(
        { error: "Weather API 요청 실패" },
        { status: weatherRes.status }
      );
    }

    const weatherData = await weatherRes.json();

    return NextResponse.json(weatherData);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
