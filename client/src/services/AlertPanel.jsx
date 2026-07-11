import { Paper, Typography, Box, Chip } from "@mui/material";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";

export default function AlertPanel() {
  return (
    <Paper
      sx={{
        p: 3,
        borderRadius: 4,
        background: "#0f172a",
        color: "white",
        border: "1px solid rgba(255,0,0,.25)"
      }}
    >
      <Box
        display="flex"
        alignItems="center"
        gap={2}
      >
        <WarningAmberRoundedIcon
          sx={{
            color: "#ff9800",
            fontSize: 38
          }}
        />

        <Typography
          variant="h5"
          fontWeight="bold"
        >
          Emergency Alerts
        </Typography>
      </Box>

      <Chip
        label="No Active Alerts"
        color="success"
        sx={{
          mt: 3
        }}
      />

      <Typography sx={{ mt: 2 }}>
        Mumbai Emergency Monitoring System is active.
      </Typography>
    </Paper>
  );
}