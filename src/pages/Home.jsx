
import React from 'react';
import { Box, Button, Typography, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <Box sx={{
      minHeight: '100vh',
      backgroundColor: '#f4f7fc',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <Container maxWidth="md">
        <Box sx={{
          textAlign: 'center',
          backgroundColor: 'white',
          padding: 6,
          borderRadius: 4,
          boxShadow: 3
        }}>
          <Typography variant="h2" fontWeight="bold" color="primary">
            CredVault
          </Typography>

          <Typography variant="h6" sx={{ mt: 2, mb: 5 }}>
            Certificate Issuing & Verification Platform
          </Typography>

          <Box sx={{
            display: 'flex',
            justifyContent: 'center',
            gap: 2,
            flexWrap: 'wrap'
          }}>
            <Button variant="contained" onClick={() => navigate('/request')}>
              Request Certificate
            </Button>

            <Button variant="contained" onClick={() => navigate('/track')}>
              Track Application
            </Button>

            <Button variant="contained" onClick={() => navigate('/verify')}>
              Verify Certificate
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default Home;
