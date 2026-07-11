import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Chip,
  IconButton,
  Avatar,
} from "@mui/material";

import {
  FaCloudRain,
  FaBell,
  FaRobot,
  FaMapMarkedAlt,
} from "react-icons/fa";

export default function Navbar() {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: "rgba(6,11,25,0.88)",
        backdropFilter: "blur(18px)",
        borderBottom: "1px solid rgba(0,229,255,.18)",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Box display="flex" alignItems="center" gap={2}>
          <Avatar sx={{ bgcolor: "#00E5FF", color: "#000" }}>
            <FaMapMarkedAlt />
          </Avatar>

          <Box>
            <Typography variant="h5" fontWeight="bold">
              Mumbai Digital Twin AI
            </Typography>

            <Typography variant="body2">
              Smart Flood Prediction & Emergency Navigation
            </Typography>
          </Box>
        </Box>

        <Box display="flex" gap={2}>
          <Chip
            icon={<FaRobot />}
            label="AI ONLINE"
            color="success"
          />

          <Chip
            icon={<FaCloudRain />}
            label="LIVE WEATHER"
            color="primary"
          />

          <IconButton color="inherit">
            <FaBell />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}