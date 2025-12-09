// server/server.js
const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from the frontend
app.use(express.static(path.join(__dirname, '../')));

// API Routes
app.get('/api/properties', (req, res) => {
    const properties = [
        {
            id: 1,
            title: "Luxury Beverly Hills Mansion",
            location: "Beverly Hills, CA",
            bedrooms: 6,
            bathrooms: 8,
            sqft: 12500,
            price: 25000000,
            image: "/images/property1.jpg",
            status: "For Sale"
        },
        // Add other properties as in the mock data...
    ];
    res.json(properties);
});

app.post('/api/contact', (req, res) => {
    const { name, email, phone, message } = req.body;
    // In a real app, you would save this to a database
    console.log('Contact form submission:', { name, email, phone, message });
    res.json({ success: true, message: 'Thank you for your message!' });
});

app.post('/api/newsletter', (req, res) => {
    const { email } = req.body;
    // In a real app, you would save this to a database
    console.log('Newsletter subscription:', email);
    res.json({ success: true, message: 'Thank you for subscribing!' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});