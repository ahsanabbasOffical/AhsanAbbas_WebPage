"use client";

import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import { useState } from "react";
import ContactForm from "../components/ContactForm";

export default function ContactOptions() {
  const [type, setType] = useState<string | null>(null);

  const options = [
    { title: "Request Code", value: "code" },
    { title: "Hire Me", value: "hire" },
    { title: "Book Meeting", value: "meeting" },
  ];

  return (
    <Box sx={{ py: 10 }}>
      <Container maxWidth="md">
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Contact Me
        </Typography>

        <Grid container spacing={3} mt={2}>
          {options.map((opt) => (
            <Grid item xs={12} md={4} key={opt.value}>
              <Card
                onClick={() => setType(opt.value)}
                sx={{
                  cursor: "pointer",
                  textAlign: "center",
                  p: 3,
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: 6,
                  },
                }}
              >
                <CardContent>
                  <Typography fontWeight="bold">
                    {opt.title}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Form */}
        {type && <ContactForm type={type} />}
      </Container>
    </Box>
  );
}