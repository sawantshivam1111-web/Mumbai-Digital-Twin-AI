import { Box, Grid } from "@mui/material";
import { useState } from "react";

import MapView from "./MapView";
import WeatherPanel from "./WeatherPanel";
import PredictionPanel from "./PredictionPanel";
import HospitalPanel from "./HospitalPanel";
import AlertPanel from "./AlertPanel";

export default function Dashboard() {

  const [selectedLocation, setSelectedLocation] = useState({
    name: "Dadar",
    lat: 19.0176,
    lng: 72.8562,
  });

  return (
    <Box sx={{ p: 2 }}>
      <Grid container spacing={2}>

        <Grid size={{ xs: 12, lg: 8 }}>
          <Box
            sx={{
              width: "100%",
              height: {
                xs: "450px",
                md: "600px",
                lg: "750px",
              },
              borderRadius: 4,
              overflow: "hidden",
              border: "1px solid #1e293b",
              boxShadow: "0 0 25px rgba(0,229,255,0.15)",
            }}
          >
            <MapView
              selectedLocation={selectedLocation}
              setSelectedLocation={setSelectedLocation}
            />
          </Box>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <WeatherPanel selectedLocation={selectedLocation} />

            <PredictionPanel selectedLocation={selectedLocation} />

            <HospitalPanel selectedLocation={selectedLocation} />

            <AlertPanel selectedLocation={selectedLocation} />
          </Box>
        </Grid>

      </Grid>
    </Box>
  );
}