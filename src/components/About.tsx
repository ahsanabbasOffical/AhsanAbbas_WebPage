import { Box, Typography, Container } from "@mui/material";

export default function About() {
  return (
    <Box id="about" sx={{ py: 10 }}>
      <Container maxWidth="md">
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          About Me
        </Typography>

        <Typography color="text.secondary" lineHeight={1.8}>
          I’m an aspiring full stack developer with hands-on experience in Django,
          React, and modern web technologies. I have built projects like ERP systems,
          Medical Record Systems, and E-Commerce platforms.

          <br /><br />

          Currently, I am expanding my knowledge in ASP.NET and exploring enterprise
          solutions such as Core Banking Systems. I enjoy solving real-world problems
          and building scalable applications.
        </Typography>
      </Container>
    </Box>
  );
}