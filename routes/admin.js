
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'certificate-project-secret';

const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'admin123';

// Admin Authentication Middleware
function verifyAdmin(req, res, next) {
    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Access denied. Please login.'
        });
    }

    jwt.verify(token.replace('Bearer ', ''), JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).json({
                success: false,
                message: 'Invalid or expired token'
            });
        }

        req.admin = decoded;
        next();
    });
}

// API 4: Admin Login
router.post('/admin/login', (req, res) => {
    const { username, password } = req.body;

    if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
        return res.status(401).json({
            success: false,
            message: 'Invalid username or password'
        });
    }

    const token = jwt.sign(
        { username: username },
        JWT_SECRET,
        { expiresIn: '1h' }
    );

    res.status(200).json({
        success: true,
        message: 'Admin login successful!',
        token: token
    });
});

module.exports = { router, verifyAdmin };
