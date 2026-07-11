import { useEffect, useState } from "react";
import {
  Paper,
  Typography,
  LinearProgress,
  Box,
  Chip,
} from "@mui/material";

import { getMumbaiWeather } from "../services/weatherService";
import { predictFlood } from "../utils/predictionEngine";

export default function PredictionPanel() {
  const [prediction, setPrediction] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPrediction() {
      try {
        setError(null);
        const weather = await getMumbaiWeather();
        const result = predictFlood(weather);
        setPrediction(result);
      } catch (err) {
        console.error(err);
        setError('Failed to load prediction data');
      } finally {
        setLoading(false);
      }
    }

    loadPrediction();

    const interval = setInterval(loadPrediction, 300000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <Paper
        sx={{
          p: 3,
          borderRadius: 5,
          background: "#111827",
          color: "white",
        }}
      >
        <Typography>Loading AI...</Typography>
      </Paper>
    );
  }

  if (error) {
    return (
      <Paper
        sx={{
          p: 3,
          borderRadius: 5,
          background: "#111827",
          color: "white",
        }}
      >
        <Typography color="error">{error}</Typography>
      </Paper>
    );
  }

  if (!prediction) {
    return (
      <Paper
        sx={{
          p: 3,
          borderRadius: 5,
          background: "#111827",
          color: "white",
        }}
      >
        <Typography>No prediction data available</Typography>
      </Paper>
    );
  }

  return (
    <Paper
      sx={{
        p: 3,
        borderRadius: 5,
        background: "rgba(10,15,30,.92)",
        color: "white",
        border: `1px solid ${prediction.color}`,
      }}
    >
      <Typography
        variant="h5"
        fontWeight="bold"
      >
        🤖 AI Flood Analysis
      </Typography>

      <Box mt={3}>
        <Typography variant="body1">
          Flood Risk
        </Typography>

        <Typography
          variant="h3"
          fontWeight="bold"
          sx={{
            color: prediction.color,
          }}
        >
          {prediction.risk}
        </Typography>
      </Box>

      <Box mt={3}>
        <Typography>
          AI Score : {prediction.score}/100
        </Typography>

        <LinearProgress
          variant="determinate"
          value={prediction.score}
          sx={{
            mt: 1,
            height: 10,
            borderRadius: 5,
          }}
        />
      </Box>

      <Box mt={3}>
        <Typography>
          Estimated Water Depth
        </Typography>

        <Typography variant="h5">
          {prediction.waterDepth} cm
        </Typography>
      </Box>

      <Box mt={3}>
        <Typography>
          Confidence
        </Typography>

        <Typography variant="h5">
          {prediction.confidence}%
        </Typography>
      </Box>

      <Chip
        label="AI ENGINE ACTIVE"
        color="success"
        sx={{ mt: 3 }}
      />
    </Paper>
  );
}