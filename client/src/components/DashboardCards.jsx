import { Card, CardContent, Typography } from "@mui/material";

export default function DashboardCards({
  title,
  value,
  subtitle,
  color = "#1976d2",
}) {
  return (
    <Card
      sx={{
        background: "rgba(15,23,42,0.85)",
        color: "white",
        borderRadius: 4,
        backdropFilter: "blur(10px)",
        border: `1px solid ${color}`,
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: `0 0 20px ${color}`,
        },
      }}
    >
      <CardContent>
        <Typography variant="h6">{title}</Typography>

        <Typography
          variant="h3"
          fontWeight="bold"
          sx={{ mt: 2, color }}
        >
          {value}
        </Typography>

        <Typography sx={{ mt: 1 }}>
          {subtitle}
        </Typography>
      </CardContent>
    </Card>
  );
}