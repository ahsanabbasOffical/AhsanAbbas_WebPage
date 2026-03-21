"use client";

import {
  Box,
  Typography,
  Container,
  Grid,
  LinearProgress,
  Stack,
  Chip,
  Paper,
} from "@mui/material";

import {Gird} from "@mui/material/Grid2"
const skills = {
  frontend: [
    { name: "HTML", level: 90 },
    { name: "CSS", level: 85 },
    { name: "JavaScript", level: 75 },
    { name: "TypeScript", level: 75 },
    { name: "React.js", level: 80 },
  ],
  backend: [
    { name: "Django", level: 75 },
    { name: "Flask", level: 70 },
    { name: "ASP.NET", level: 50 },
  ],
  database: [
    { name: "SQL Server", level: 70 },
    { name: "MySQL", level: 75 },
    { name: "MongoDB", level: 65 },
  ],
  tools: ["VS Code", "Visual Studio", "Git", "Chrome DevTools"],
};

export default function Skills() {
  return (
    <Box sx={{ py: 10 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Skills & Expertise
        </Typography>

        {/* Grid Sections */}
        <Grid container spacing={4} mt={2}>
          {/* Frontend */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, borderRadius: 3 }}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Frontend Development
              </Typography>

              {skills.frontend.map((skill, i) => (
                <Box key={i} mb={2}>
                  <Typography>{skill.name}</Typography>
                  <LinearProgress
                    variant="determinate"
                    value={skill.level}
                    sx={{ height: 8, borderRadius: 5 }}
                  />
                </Box>
              ))}
            </Paper>
          </Grid>

          {/* Backend */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, borderRadius: 3 }}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Backend Development
              </Typography>

              {skills.backend.map((skill, i) => (
                <Box key={i} mb={2}>
                  <Typography>{skill.name}</Typography>
                  <LinearProgress
                    variant="determinate"
                    value={skill.level}
                    sx={{ height: 8, borderRadius: 5 }}
                  />
                </Box>
              ))}
            </Paper>
          </Grid>

          {/* Database */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, borderRadius: 3 }}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Databases
              </Typography>

              {skills.database.map((skill, i) => (
                <Box key={i} mb={2}>
                  <Typography>{skill.name}</Typography>
                  <LinearProgress
                    variant="determinate"
                    value={skill.level}
                    sx={{ height: 8, borderRadius: 5 }}
                  />
                </Box>
              ))}
            </Paper>
          </Grid>

          {/* Tools */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, borderRadius: 3 }}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Tools & Technologies
              </Typography>

              <Stack direction="row" spacing={1} flexWrap="wrap">
                {skills.tools.map((tool, i) => (
                  <Chip key={i} label={tool} />
                ))}
              </Stack>
            </Paper>
          </Grid>
        </Grid>

        {/* 🔥 PRO SECTION (Stats) */}
        <Box mt={8}>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Professional Summary
          </Typography>

          <Grid container spacing={3} mt={2}>
            {[
              { label: "Projects Built", value: "10+" },
              { label: "Technologies Used", value: "10+" },
              { label: "Learning Focus", value: "Enterprise Systems" },
              { label: "Experience Level", value: "Junior Developer" },
            ].map((item, i) => (
              <Grid item xs={6} md={3} key={i}>
                <Paper
                  sx={{
                    p: 3,
                    textAlign: "center",
                    borderRadius: 3,
                  }}
                >
                  <Typography variant="h5" fontWeight="bold">
                    {item.value}
                  </Typography>
                  <Typography color="text.secondary">
                    {item.label}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}