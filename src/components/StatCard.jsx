import { Paper, Typography, Box } from "@mui/material";

export default function StatCard({ label, value, helperText, icon, accent }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        border: "1px solid #e9ecf3",
        borderRadius: 3,
        minWidth: 0,
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography color="text.secondary" variant="body2" fontWeight={600}>
          {label}
        </Typography>
        <Box
          sx={{
            display: "grid",
            placeItems: "center",
            width: 38,
            height: 38,
            borderRadius: 2,
            bgcolor: accent || "#eeecff",
            color: "primary.main",
          }}
        >
          {icon}
        </Box>
      </Box>
      <Typography variant="h4" fontWeight={800} sx={{ my: 1 }}>
        {value}
      </Typography>
      <Typography color="text.secondary" variant="caption">
        {helperText}
      </Typography>
    </Paper>
  );
}