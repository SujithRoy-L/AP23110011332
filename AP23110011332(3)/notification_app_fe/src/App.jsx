import React, { useEffect, useState } from "react";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Box,
  CircularProgress,
  Typography,
} from "@mui/material";
import Home from "./pages/Home";
import { authenticate } from "./services/auth";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#3f51b5" },
    secondary: { main: "#f50057" },
    background: { default: "#f4f6f8" },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 12 },
      },
    },
  },
});

function App() {
  const [authStatus, setAuthStatus] = useState("loading");

  useEffect(() => {
    const initAuth = async () => {
      try {
        await authenticate(
          "sujithroy_lingam" + "@srmap.edu.in",
          "sujith roy",
          "ap23110011332",
          "QkbpxH",
          "f2c168f3-517f-4b65-9e3a-d7a62e96eff7",
          "ymRNGFzFXMMxXrVY",
        );
        setAuthStatus("authenticated");
      } catch (error) {
        console.error("Initial authentication failed", error);
        setAuthStatus("error");
      }
    };

    initAuth();
  }, []);

  if (authStatus === "loading") {
    return (
      <Box
        sx={{
          display: "flex",
          height: "100vh",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (authStatus === "error") {
    return (
      <Box
        sx={{
          display: "flex",
          height: "100vh",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography color="error">
          Authentication failed. Check API credentials or network.
        </Typography>
      </Box>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Home />
    </ThemeProvider>
  );
}

export default App;
