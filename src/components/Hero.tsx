"use client";
import { Box, Typography, Button, Stack } from "@mui/material";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

export default function Hero() {
  return (
    <Box
      sx={{
        // background: "linear-gradient(to bottom, #0f172a, #020617)",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        px: 2,
      }}
    >
      <Box 
       component={motion.div}
       variants={fadeInUp}
       initial="hidden"
       animate="show">
        <Typography variant="h3" fontWeight="bold">
          Ahsan Abbas
        </Typography>

        <Typography variant="h6" color="text.secondary" mt={2}>
          Full Stack Developer (Django | React | ASP.NET)
        </Typography>

        <Typography mt={2}>
          I build scalable web applications and enterprise solutions.
        </Typography>

        <Stack direction="row" spacing={2} mt={4} justifyContent="center">
          <Button variant="contained">View Projects</Button>
          <Button variant="outlined">Download CV</Button>
        </Stack>
      </Box>
    </Box>
  );
}