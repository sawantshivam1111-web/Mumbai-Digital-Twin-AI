import { useEffect, useState } from "react";
import {
  Paper,
  Typography,
  Divider,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

export default function HospitalPanel({ selectedLocation }) {
  const [loading, setLoading] = useState(true);
  const [hospitals, setHospitals] = useState([]);

  useEffect(() => {
    loadHospitals();
  }, [selectedLocation]);

  async function loadHospitals() {
    try {
      setLoading(true);

      const overpassQuery = `
[out:json][timeout:25];

node
  ["amenity"="hospital"]
  (around:3000,${selectedLocation.lat},${selectedLocation.lng});

out body;
`;

      const response = await fetch(
        "https://overpass-api.de/api/interpreter",
        {
          method: "POST",
          body: overpassQuery,
        }
      );

      const data = await response.json();

      const unique = [];

      const names = new Set();

      data.elements.forEach((hospital) => {

        const name = hospital.tags?.name;

        if (!name) return;

        if (names.has(name)) return;

        names.add(name);

        unique.push(hospital);

      });

      setHospitals(unique);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Paper
      sx={{
        p:3,
        bgcolor:"#0f172a",
        color:"white",
        borderRadius:4
      }}
    >
      <Typography variant="h5" fontWeight="bold">
        🏥 Nearby Hospitals
      </Typography>

      <Typography color="#38bdf8" mt={1}>
        📍 {selectedLocation.name}
      </Typography>

      <Divider sx={{my:2}} />

      {loading ? (

        <CircularProgress color="inherit"/>

      ) : (

        <List>

          {hospitals.length===0 && (

            <Typography>
              No Hospitals Found
            </Typography>

          )}

          {hospitals.map((hospital)=>(

            <ListItem key={hospital.id}>

              <ListItemText

                primary={hospital.tags.name}

                secondary={`Lat: ${hospital.lat.toFixed(4)}  |  Lng: ${hospital.lon.toFixed(4)}`}

                secondaryTypographyProps={{
                  color:"#94a3b8"
                }}

              />

            </ListItem>

          ))}

        </List>

      )}

    </Paper>
  );
}