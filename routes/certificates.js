
const express = require('express');
const router = express.Router();

const db = require('./database');
const { verifyAdmin } = require('./admin');
// API 3: Verify Certificate
router.get('/certificates/verify/:certificateId', (req, res) => {
    const certificateId = req.params.certificateId;

    const sql = `
        SELECT Certificates.certificateId,
               Applications.name,
               Applications.phone,
               Certificates.issuedOn,
               Certificates.status
        FROM Certificates
        JOIN Applications
        ON Certificates.applicationId = Applications.applicationId
        WHERE Certificates.certificateId = ?
    `;

    db.get(sql, [certificateId], (err, row) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Database error'
            });
        }

        if (!row) {
            return res.status(404).json({
                success: false,
                message: 'Certificate not found'
            });
        }

        res.status(200).json(row);
    });
});

// API 8: Get All Certificates (Admin Only)
router.get('/admin/certificates', verifyAdmin, (req, res) => {
    const sql = `
        SELECT Certificates.certificateId,
               Certificates.applicationId,
               Applications.name,
               Certificates.issuedOn,
               Certificates.status
        FROM Certificates
        JOIN Applications
        ON Certificates.applicationId = Applications.applicationId
    `;

    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Database error'
            });
        }

        res.status(200).json(rows);
    });
});

// API 9: Revoke Certificate (Admin Only)
router.patch('/admin/certificates/:certificateId/revoke', verifyAdmin, (req, res) => {
    const certificateId = req.params.certificateId;

    db.run(
        "UPDATE Certificates SET status = 'Revoked' WHERE certificateId = ? AND status = 'Valid'",
        [certificateId],
        function(err) {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Database error'
                });
            }

            if (this.changes === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Valid certificate not found'
                });
            }

            res.status(200).json({
                success: true,
                message: 'Certificate revoked successfully!',
                certificateId: certificateId,
                status: 'Revoked'
            });
        }
    );
});

module.exports = router;
