
import React, { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel,
  MenuItem
} from '@mui/material';

function Request() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    gender: '',
    city: '',
    state: ''
  });

  const [message, setMessage] = useState('');
  const [applicationId, setApplicationId] = useState('');
  const [loading, setLoading] = useState(false);

  const states = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam',
    'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
    'Haryana', 'Himachal Pradesh', 'Jharkhand',
    'Karnataka', 'Kerala', 'Madhya Pradesh',
    'Maharashtra', 'Manipur', 'Meghalaya',
    'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
    'Rajasthan', 'Sikkim', 'Tamil Nadu',
    'Telangana', 'Tripura', 'Uttar Pradesh',
    'Uttarakhand', 'West Bengal'
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.name || !form.phone || !form.gender ||
      !form.city || !form.state
    ) {
      setMessage('Please fill all fields');
      return;
    }

    setLoading(true);
    setMessage('');
    setApplicationId('');

    try {
      const response = await fetch(
        'http://localhost:5000/api/applications',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(form)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Application submission failed');
      }

      setMessage('Application submitted successfully!');
      setApplicationId(data.applicationId);
      setForm({
        name: '',
        phone: '',
        gender: '',
        city: '',
        state: ''
      });

    } catch (error) {
      setMessage(error.message || 'Cannot connect to backend');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', p: 4 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Request Certificate
      </Typography>

      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          fullWidth label="Name" name="name"
          value={form.name} onChange={handleChange}
          margin="normal"
        />

        <TextField
          fullWidth label="Phone" name="phone"
          type="tel" value={form.phone}
          onChange={handleChange} margin="normal"
        />

        <FormLabel sx={{ mt: 2 }}>Gender</FormLabel>
        <RadioGroup row name="gender" value={form.gender}
          onChange={handleChange}>
          <FormControlLabel value="Male" control={<Radio />} label="Male" />
          <FormControlLabel value="Female" control={<Radio />} label="Female" />
          <FormControlLabel value="Other" control={<Radio />} label="Other" />
        </RadioGroup>

        <TextField
          fullWidth label="City" name="city"
          value={form.city} onChange={handleChange}
          margin="normal"
        />

        <TextField
          select fullWidth label="State" name="state"
          value={form.state} onChange={handleChange}
          margin="normal"
        >
          {states.map((state) => (
            <MenuItem key={state} value={state}>
              {state}
            </MenuItem>
          ))}
        </TextField>

        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{ mt: 3 }}
          disabled={loading}
        >
          {loading ? 'Submitting...' : 'Submit'}
        </Button>
      </Box>

      {message && (
        <Box sx={{ mt: 3 }}>
          <Typography color={applicationId ? 'success.main' : 'error'}>
            {message}
          </Typography>

          {applicationId && (
            <Typography fontWeight="bold">
              Application ID: #{applicationId}
            </Typography>
          )}
        </Box>
      )}
    </Box>
  );
}

export default Request;
