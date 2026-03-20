"use client";

import {
  Box,
  TextField,
  Button,
  Typography,
  Stack,
} from "@mui/material";

export default function ContactForm({ type }: { type: string }) {
  const getTitle = () => {
    if (type === "code") return "Request Project Code";
    if (type === "hire") return "Hire Me for Services";
    if (type === "meeting") return "Book a Meeting";
  };

  return (
    <Box mt={5}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        {getTitle()}
      </Typography>

      <Stack spacing={2} mt={2}>
        <TextField label="Your Name" fullWidth />
        <TextField label="Email" fullWidth />

        {/* Dynamic Fields */}
        {type === "code" && (
          <TextField label="Which Project?" fullWidth />
        )}

        {type === "hire" && (
          <>
            <TextField label="Project Type (Website, ERP, etc.)" fullWidth />
            <TextField label="Budget (Optional)" fullWidth />
          </>
        )}

        {type === "meeting" && (
          <>
            <TextField label="Preferred Date" type="date" InputLabelProps={{ shrink: true }} fullWidth />
            <TextField label="Meeting Topic" fullWidth />
          </>
        )}

        <TextField
          label="Message"
          multiline
          rows={4}
          fullWidth
        />

        <Button
          variant="contained"
          onClick={() => {
            alert("Hook this to Email / WhatsApp API later");
          }}
        >
          Submit
        </Button>
      </Stack>
    </Box>
  );
}