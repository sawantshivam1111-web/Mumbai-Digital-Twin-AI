import { useState } from "react";
import { TextField, Paper } from "@mui/material";

export default function SearchBar({ onSearch }) {
  const [location, setLocation] = useState("");

  const searchLocation = async (e) => {
    if (e.key !== "Enter") return;

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          location + ", Mumbai"
        )}`
      );

      const data = await response.json();

      if (data.length > 0) {
        onSearch({
          lat: parseFloat(data[0].lat),
          lng: parseFloat(data[0].lon),
          name: data[0].display_name,
        });
      } else {
        alert("Location not found");
      }
    } catch (err) {
      console.error(err);
      alert("Search failed");
    }
  };

  return (
    <Paper
      sx={{
        position: "absolute",
        top: 20,
        left: 20,
        zIndex: 1000,
        width: 350,
      }}
    >
      <TextField
        fullWidth
        placeholder="Search Dadar, Andheri, Bandra..."
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        onKeyDown={searchLocation}
      />
    </Paper>
  );
}