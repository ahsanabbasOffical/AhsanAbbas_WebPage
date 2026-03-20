"use client";

import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  Box,
  List,
  ListItemButton,
  ListItemText,
  Button,
  Stack,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useThemeContext } from "@/theme/ThemeRegistry";
import Translate from "@/components/Translate";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { mode, toggleTheme } = useThemeContext();
  const pathname = usePathname();

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backdropFilter: "blur(12px)",
          background: "rgba(15,23,42,0.7)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          {/* Logo */}
          <Typography
            variant="h6"
            component={Link}
            href="/"
            sx={{
              textDecoration: "none",
              color: "inherit",
              fontWeight: "bold",
              letterSpacing: 1,
            }}
          >
            Ahsan Abbas
          </Typography>

          {/* Desktop Menu */}
          <Stack
            direction="row"
            spacing={3}
            alignItems="center"
            sx={{ display: { xs: "none", md: "flex" } }}
          >
            {menuItems.map((item) => (
              <Box key={item.name} sx={{ position: "relative" }}>
                <Button
                  component={Link}
                  href={item.path}
                  sx={{
                    color:
                      pathname === item.path ? "#6366f1" : "text.primary",
                    fontWeight: pathname === item.path ? "bold" : "normal",
                  }}
                >
                  {item.name}
                </Button>

                {/* Animated underline */}
                {pathname === item.path && (
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: -2,
                      left: 0,
                      width: "100%",
                      height: 2,
                      background: "#6366f1",
                      borderRadius: 2,
                    }}
                  />
                )}
              </Box>
            ))}
          </Stack>

          {/* Right Side */}
          <Stack direction="row" spacing={1} alignItems="center">
            {/* Translate */}
            {/* <Box sx={{ display: { xs: "none", md: "block" } }}>
              <Translate />
            </Box> */}

            {/* Theme Toggle */}
            <IconButton color="inherit" onClick={toggleTheme}>
              {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>

            {/* Hire Me CTA */}
            <Button
              variant="contained"
              href="/contact"
              sx={{
                display: { xs: "none", md: "inline-flex" },
                boxShadow: "0 0 15px rgba(99,102,241,0.5)",
              }}
            >
              Hire Me
            </Button>

            {/* Mobile Menu */}
            <IconButton
              color="inherit"
              sx={{ display: { xs: "inline-flex", md: "none" } }}
              onClick={() => setOpen(true)}
            >
              <MenuIcon />
            </IconButton>
          </Stack>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 250, p: 2 }}>
          <List>
            {menuItems.map((item) => (
              <ListItemButton
                key={item.name}
                component={Link}
                href={item.path}
                onClick={() => setOpen(false)}
                selected={pathname === item.path}
              >
                <ListItemText primary={item.name} />
              </ListItemButton>
            ))}
          </List>

          <Box mt={2}>
            <Translate />
          </Box>
        </Box>
      </Drawer>
    </>
  );
}