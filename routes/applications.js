
const express = require('express');
const router = express.Router();

const db = require('./database');
const { verifyAdmin } = require('./admin');

// API 1: Submit Application
router.post('/applications', (req, res) => {
    const { name, phone, gender, city, state } = req.body;

    if (!name || !phone || !gender || !city || !state) {
        return res.status(400).json({
            success: false,
            message: 'All fields are required'
        });
    }

    const sql = `
        INSERT INTO Applications (name, phone, gender, city, state)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.run(sql, [name, phone, gender, city, state], function(err) {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Application submission failed'
            });
        }

        res.status(201).json({
            success: true,
            message: 'Application submitted successfully!',
            applicationId: this.lastID,
            status: 'Pending'
        });
    });
});

// API 2: Track Application
router.get('/applications/track/:applicationId', (req, res) => {
    const applicationId = req.params.applicationId;

    db.get(
        'SELECT * FROM Applications WHERE applicationId = ?',
        [applicationId],
        (err, row) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Database error'
                });
            }

            if (!row) {
                return res.status(404).json({
                    success: false,
                    message: 'Application not found'
                });
            }

            res.status(200).json({
                applicationId: row.applicationId,
                name: row.name,
                status: row.status,
                submittedAt: row.submittedAt
            });
        }
    );
});

// API 5: Get All Applications (Admin Only)
router.get('/admin/applications', verifyAdmin, (req, res) => {
    db.all('SELECT * FROM Applications', [], (err, rows) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Database error'
            });
        }

        res.status(200).json(rows);
    });
});

// API 6: Approve Application
router.patch('/admin/applications/:applicationId/approve', verifyAdmin, (req, res) => {
    const applicationId = req.params.applicationId;

    db.get(
        'SELECT * FROM Applications WHERE applicationId = ?',
        [applicationId],
        (err, application) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Database error'
                });
            }

            if (!application) {
                return res.status(404).json({
                    success: false,
                    message: 'Application not found'
                });
            }

            if (application.status !== 'Pending') {
                return res.status(400).json({
                    success: false,
                    message: 'Application is not pending'
                });
            }

            db.run(
                "UPDATE Applications SET status = 'Approved' WHERE applicationId = ?",
                [applicationId],
                (err) => {
                    if (err) {
                        return res.status(500).json({
                            success: false,
                            message: 'Approval failed'
                        });
                    }

                    db.run(
                        'INSERT INTO Certificates (applicationId) VALUES (?)',
                        [applicationId],
                        function(err) {
                            if (err) {
                                return res.status(500).json({
                                    success: false,
                                    message: 'Certificate creation failed'
                                });
                            }

                            res.status(200).json({
                                success: true,
                                message: 'Application approved successfully!',
                                certificateId: this.lastID
                            });
                        }
                    );
                }
            );
        }
    );
});

// API 7: Reject Application
router.patch('/admin/applications/:applicationId/reject', verifyAdmin, (req, res) => {
    const applicationId = req.params.applicationId;

    db.run(
        "UPDATE Applications SET status = 'Rejected' WHERE applicationId = ? AND status = 'Pending'",
        [applicationId],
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
                    message: 'Pending application not found'
                });
            }

            res.status(200).json({
                success: true,
                message: 'Application rejected successfully!',
                applicationId: applicationId,
                status: 'Rejected'
            });
        }
    );
});

module.exports = router;
