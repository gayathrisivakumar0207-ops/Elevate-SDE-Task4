
import React, { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper
} from '@mui/material';

function Track() {
  const [appId, setAppId] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTrack = async () => {
    setResult(null);
    setError('');

    if (!appId.trim()) {
      setError('Please enter Application ID');
      return;
    }

    const id = appId.trim().replace('#APP-', '').replace('APP-', '');

    if (!/^\d+$/.test(id)) {
      setError('Please enter a valid Application ID');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `http://localhost:5000/api/applications/track/${id}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Application ID not found');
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
          Track Application
        </Typography>

        <TextField
          fullWidth
          label="Application ID"
          placeholder="Example: 1 or APP-0001"
          value={appId}
          onChange={(e) => setAppId(e.target.value)}
        />

        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 3 }}
          onClick={handleTrack}
          disabled={loading}
        >
          {loading ? 'Checking...' : 'Track'}
        </Button>

        {error && (
          <Typography color="error" sx={{ mt: 2 }}>
            {error}
          </Typography>
        )}

        {result && (
          <Box sx={{ mt: 3 }}>
            <Typography>Name: {result.name}</Typography>
            <Typography>Status: {result.status}</Typography>
            <Typography>
              Submission Date: {result.submittedAt}
            </Typography>
          </Box>
        )}
      </Paper>
    </Box>
  );
}

export default Track;
