export function predictFlood(weather) {
  if (!weather) {
    return {
      risk: "UNKNOWN",
      score: 0,
      waterDepth: 0,
      confidence: 0,
      color: "#9CA3AF",
    };
  }

  let score = 0;

  if (weather.rain >= 5) score += 25;
  if (weather.rain >= 15) score += 25;

  if (weather.relative_humidity_2m >= 80) score += 20;

  if (weather.wind_speed_10m >= 25) score += 15;

  if (weather.temperature_2m <= 25) score += 15;

  let risk = "LOW";
  let color = "#22C55E";

  if (score >= 35) {
    risk = "MODERATE";
    color = "#FACC15";
  }

  if (score >= 60) {
    risk = "HIGH";
    color = "#F97316";
  }

  if (score >= 85) {
    risk = "SEVERE";
    color = "#EF4444";
  }

  return {
    score,
    risk,
    color,
    confidence: Math.min(score + 10, 99),
    waterDepth: Math.round(score * 1.15),
  };
}