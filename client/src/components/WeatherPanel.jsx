import { useEffect, useState } from "react";
import {
  Paper,
  Typography,
  Divider,
  CircularProgress,
} from "@mui/material";

export default function WeatherPanel({ selectedLocation }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadWeather() {
      try {
        setLoading(true);

        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${selectedLocation.lat}&longitude=${selectedLocation.lng}&current=temperature_2m,relative_humidity_2m,rain,wind_speed_10m`
        );

        const data = await response.json();

        setWeather(data.current);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadWeather();
  }, [selectedLocation]);

  return (
    <Paper
      sx={{
        p: 3,
        bgcolor: "#0f172a",
        color: "white",
        borderRadius: 4,
        border: "1px solid #1e293b",
      }}
    >
      <Typography variant="h5" fontWeight="bold">
        🌦 Live Weather
      </Typography>

      <Typography sx={{ mt: 1, color: "#38bdf8" }}>
        📍 {selectedLocation.name}
      </Typography>

      <Divider sx={{ my: 2, bgcolor: "#334155" }} />

      {loading ? (
        <CircularProgress color="inherit" />
      ) : weather ? (
        <>
          <Typography>
            🌡 Temperature : {weather.temperature_2m} °C
          </Typography>

          <Typography sx={{ mt: 1 }}>
            💧 Humidity : {weather.relative_humidity_2m} %
          </Typography>

          <Typography sx={{ mt: 1 }}>
            🌧 Rain : {weather.rain} mm
          </Typography>

          <Typography sx={{ mt: 1 }}>
            💨 Wind : {weather.wind_speed_10m} km/h
          </Typography>
        </>
      ) : (
        <Typography color="error">
          Weather unavailable
        </Typography>
      )}
    </Paper>
  );
}