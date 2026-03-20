"use client";

import {
  Box,
  Typography,
  Container,
  Card,
  CardContent,
  Button,
  Chip,
  Stack,
} from "@mui/material";
import { projects } from "@/data/projects";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function Projects() {
  return (
    <Box sx={{ py: 10 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Projects
        </Typography>

        {/* CSS GRID (better than MUI Grid) */}
        <Box
         component={motion.div}
  variants={staggerContainer}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
  sx={{
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      sm: "repeat(2, 1fr)",
      md: "repeat(3, 1fr)",
    },
    gap: 4,
    mt: 4,
  }}
        >
          {projects.map((project, index) => (
            <Card
                component={motion.div}
  variants={fadeInUp}
  whileHover={{ scale: 1.03 }}
  transition={{ duration: 0.3 }}
  sx={{
    borderRadius: 3,
    overflow: "hidden",
    position: "relative",
  }}

            >
              {/* Image */}
              <Box
                component="img"
                src={project.image}
                alt={project.title}
                sx={{
                  width: "100%",
                  height: 200,
                  objectFit: "cover",
                }}
              />

              {/* Overlay (🔥 MAIN FEATURE) */}
              <Box
                className="overlay"
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: 200,
                  background: "rgba(0,0,0,0.7)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 2,
                  opacity: 0,
                  transition: "0.3s",
                }}
              >
                <Button
  variant="contained"
  sx={{
    boxShadow: "0 0 20px rgba(99,102,241,0.5)",
  }}
>
  Live
</Button>
<Button
  variant="outlined"
  href={`mailto:ahsanabbaskhican@gmail.com?subject=Request for Project Code: ${project.title}`}
  sx={{ color: "#fff", borderColor: "#fff" }}
>
  Request Code
</Button>
              </Box>

              {/* Content */}
              <CardContent>
                <Typography variant="h6" fontWeight="bold">
                  {project.title}
                </Typography>

                <Typography color="text.secondary" mt={1}>
                  {project.description}
                </Typography>

                <Stack direction="row" spacing={1} mt={2} flexWrap="wrap">
                  {project.tech.map((tech, i) => (
                    <Chip key={i} label={tech} size="small" />
                  ))}
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}