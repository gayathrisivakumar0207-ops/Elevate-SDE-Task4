
import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Typography,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell
} from '@mui/material';

function Applications() {
  const [applications, setApplications] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem('adminToken');

  const fetchApplications = async () => {
    try {
      const response = await fetch(
        'http://localhost:5000/api/admin/applications',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to load applications');
      }

      setApplications(Array.isArray(data) ? data : data.applications || []);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const updateStatus = async (id, status) => {
    setMessage('');

    try {
      const action = status === 'Approved' ? 'approve' : 'reject';

      const response = await fetch(
        `http://localhost:5000/api/admin/applications/${id}/${action}`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to update application');
      }

      if (status === 'Approved') {
        setMessage(
          `Application approved! Certificate ID: ${data.certificateId}`
        );
      } else {
        setMessage('Application rejected successfully!');
      }

      fetchApplications();

    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Applications
      </Typography>

      {message && (
        <Typography sx={{ mb: 2 }} color="primary">
          {message}
        </Typography>
      )}

      {loading ? (
        <Typography>Loading applications...</Typography>
      ) : (
        <Paper sx={{ width: '100%', overflowX: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Application ID</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Gender</TableCell>
                <TableCell>City</TableCell>
                <TableCell>State</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {applications.map((app) => (
                <TableRow key={app.applicationId}>
                  <TableCell>
                    #APP-{String(app.applicationId).padStart(4, '0')}
                  </TableCell>
                  <TableCell>{app.name}</TableCell>
                  <TableCell>{app.phone}</TableCell>
                  <TableCell>{app.gender}</TableCell>
                  <TableCell>{app.city}</TableCell>
                  <TableCell>{app.state}</TableCell>
                  <TableCell>{app.status}</TableCell>
                  <TableCell>
                    {app.status === 'Pending' && (
                      <>
                        <Button
                          size="small"
                          variant="contained"
                          color="success"
                          onClick={() =>
                            updateStatus(app.applicationId, 'Approved')
                          }
                        >
                          Issue
                        </Button>

                        <Button
                          size="small"
                          variant="contained"
                          color="error"
                          sx={{ ml: 1 }}
                          onClick={() =>
                            updateStatus(app.applicationId, 'Rejected')
                          }
                        >
                          Reject
                        </Button>
                      </>
                    )}
                  </TableCell>
                </TableRow>
              ))}

              {applications.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    No applications found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Paper>
      )}
    </Box>
  );
}

export default Applications;
