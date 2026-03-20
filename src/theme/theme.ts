"use client";

import { createTheme } from "@mui/material/styles";

export const getTheme = (mode: "light" | "dark") =>
  createTheme({
    palette: {
      mode,
      ...(mode === "dark"
        ? {
            background: {
              default: "#0f172a",
              paper: "#111827",
            },
            primary: {
              main: "#6366f1",
            },
            secondary: {
              main: "#22c55e",
            },
            text: {
              primary: "#e5e7eb",
              secondary: "#9ca3af",
            },
          }
        : {
            background: {
              default: "#f9fafb",
              paper: "#ffffff",
            },
            primary: {
              main: "#4f46e5",
            },
          }),
    },

    shape: {
      borderRadius: 12,
    },

    typography: {
      fontFamily: "Inter, sans-serif",
    },

    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundColor: "#111827",
            border: "1px solid rgba(255,255,255,0.05)",
          },
        },
      },

      MuiAppBar: {
        styleOverrides: {
          root: {
            background: "rgba(17,24,39,0.7)",
            backdropFilter: "blur(10px)",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
          },
        },
      },

      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: "none",
            borderRadius: 8,
          },
        },
      },
    },
  });