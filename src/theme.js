import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#5546e8" },
    background: { default: "#f5f7fb", paper: "#ffffff" },
    text: { primary: "#20243a", secondary: "#737b91" },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    button: { textTransform: "none", fontWeight: 600 },
  },
});

export default theme;