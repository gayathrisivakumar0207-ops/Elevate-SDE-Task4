const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Import API route files
const applicationRoutes = require('./routes/applications');
const certificateRoutes = require('./routes/certificates');
const { router: adminRoutes } = require('./routes/admin');

// Connect API routes
app.use('/api', applicationRoutes);
app.use('/api', certificateRoutes);
app.use('/api', adminRoutes);

// Start server
app.listen(5000, () => {
    console.log('Server running at http://localhost:5000');
});