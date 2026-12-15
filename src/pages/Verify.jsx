
import React, { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper
} from '@mui/material';

function Verify() {
  const [certificateId, setCertificateId] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    setResult(null);
    setError('');

    if (!certificateId.trim()) {
      setError('Please enter Certificate ID');
      return;
    }

    const id = certificateId.trim().replace('CERT-', '');

    if (!/^\d+$/.test(id)) {
      setError('Please enter a valid Certificate ID');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `http://localhost:5000/api/certificates/verify/${id}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Certificate not found');
      }

      setResult(data);

    } catch (error) {
      setError(error.message || 'Cannot connect to backend');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', p: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" fontWeight="bold" mb={3}>
          Verify Certificate
        </Typography>

        <TextField
          fullWidth
          label="Certificate ID"
          placeholder="Example: 1 or CERT-0001"
          value={certificateId}
          onChange={(e) => setCertificateId(e.target.value)}
        />

        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 3 }}
          onClick={handleVerify}
          disabled={loading}
        >
          {loading ? 'Verifying...' : 'Verify'}
        </Button>

        {error && (
          <Typography color="error" sx={{ mt: 2 }}>
            {error}
          </Typography>
        )}

        {result && (
          <Box sx={{ mt: 3 }}>
            <Typography>Name: {result.name}</Typography>
            <Typography>Phone: {result.phone}</Typography>
            <Typography>Issued On: {result.issuedOn}</Typography>
            <Typography>Status: {result.status}</Typography>
          </Box>
        )}
      </Paper>
    </Box>
  );
}

export default Verify;
