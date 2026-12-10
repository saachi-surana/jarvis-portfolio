import { NextResponse } from "next/server";

// Seattle weather from Open-Meteo (no key). Cached on the server for 15 min
// (ISR), so visitors never hit Open-Meteo directly.
export const revalidate = 900;

const URL =
  "https://api.open-meteo.com/v1/forecast?latitude=47.6062&longitude=-122.3321" +
  "&current=temperature_2m,weather_code,pressure_msl,relative_humidity_2m" +
  "&temperature_unit=fahrenheit&timezone=America%2FLos_Angeles";

// WMO weather codes → short HUD words.
function condition(code: number): string {
  if (code === 0) return "CLEAR";
  if (code <= 2) return "PARTLY CLOUDY";
  if (code === 3) return "OVERCAST";
  if (code <= 48) return "FOG";
  if (code <= 57) return "DRIZZLE";
  if (code <= 67) return "RAIN";
  if (code <= 77) return "SNOW";
  if (code <= 82) return "SHOWERS";
  if (code <= 86) return "SNOW SHOWERS";
  return "THUNDERSTORM";
}

export async function GET() {
  try {
    const r = await fetch(URL, { next: { revalidate: 900 } });
    if (!r.ok) throw new Error(String(r.status));
    const j = await r.json();
    const c = j.current;
    return NextResponse.json({
      ok: true,
      condition: condition(Number(c.weather_code)),
      tempF: Math.round(Number(c.temperature_2m)),
      humidity: Math.round(Number(c.relative_humidity_2m)),
      pressureHpa: Number(c.pressure_msl),
      pressureInHg: Number((Number(c.pressure_msl) * 0.02953).toFixed(2)),
      time: String(c.time),
    });
  } catch {
    return NextResponse.json({ ok: false });
  }
}
