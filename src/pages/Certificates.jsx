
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

function Certificates() {
  const [certificates, setCertificates] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem('adminToken');

  const fetchCertificates = async () => {
    try {
      const response = await fetch(
        'http://localhost:5000/api/admin/certificates',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to load certificates');
      }

      setCertificates(Array.isArray(data) ? data : data.certificates || []);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCertificates();
  }, []);

  const revokeCertificate = async (id) => {
    setMessage('');

    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/certificates/${id}/revoke`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to revoke certificate');
      }

      setMessage('Certificate revoked successfully!');
      fetchCertificates();

    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Certificates
      </Typography>

      {message && (
        <Typography color="primary" sx={{ mb: 2 }}>
          {message}
        </Typography>
      )}

      {loading ? (
        <Typography>Loading certificates...</Typography>
      ) : (
        <Paper sx={{ width: '100%', overflowX: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Certificate ID</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Issued On</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {certificates.map((cert) => (
                <TableRow key={cert.certificateId}>
                  <TableCell>
                    CERT-{String(cert.certificateId).padStart(4, '0')}
                  </TableCell>
                  <TableCell>{cert.name}</TableCell>
                  <TableCell>{cert.issuedOn}</TableCell>
                  <TableCell>{cert.status}</TableCell>
                  <TableCell>
                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                      disabled={cert.status === 'Revoked'}
                      onClick={() => revokeCertificate(cert.certificateId)}
                    >
                      Revoke
                    </Button>
                  </TableCell>
                </TableRow>
              ))}

              {certificates.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No certificates found.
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

export default Certificates;
